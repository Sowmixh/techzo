const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/auth');
const db = require('../data/database');

// @route   GET /api/delivery
// @desc    Get all deliveries for logged-in delivery agent
// @access  Private (Delivery Agent)
router.get('/', authMiddleware, authorize('delivery', 'admin'), (req, res) => {
  try {
    let deliveries;

    if (req.user.role === 'delivery') {
      deliveries = db.getDeliveriesByAgentId(req.user.id);
    } else {
      deliveries = db.getAllDeliveries();
    }

    res.json({
      success: true,
      count: deliveries.length,
      data: deliveries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/delivery/available
// @desc    Get available delivery assignments
// @access  Private (Delivery Agent)
router.get('/available', authMiddleware, authorize('delivery'), (req, res) => {
  try {
    // Get orders that are ready for delivery but not assigned
    const orders = db.getAllOrders().filter(o => 
      o.status === 'processing' && !o.assignedDeliveryAgent
    );

    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/delivery/assign
// @desc    Assign delivery to agent
// @access  Private (Admin, Delivery Agent)
router.post('/assign', authMiddleware, authorize('admin', 'delivery'), (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: 'Order ID is required'
      });
    }

    const order = db.getOrderById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.assignedDeliveryAgent) {
      return res.status(400).json({
        success: false,
        message: 'Order already assigned to a delivery agent'
      });
    }

    const agentId = req.user.role === 'delivery' ? req.user.id : req.body.agentId;
    const agent = db.getUserById(agentId);

    if (!agent || agent.role !== 'delivery') {
      return res.status(404).json({
        success: false,
        message: 'Delivery agent not found'
      });
    }

    // Create delivery record
    const delivery = db.createDelivery({
      orderId: order.id,
      agentId: agent.id,
      agentName: agent.name,
      customerAddress: order.deliveryAddress,
      status: 'assigned',
      estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      trackingHistory: [
        {
          status: 'assigned',
          message: `Assigned to ${agent.name}`,
          timestamp: new Date().toISOString(),
          location: 'Warehouse'
        }
      ]
    });

    // Update order
    db.updateOrder(orderId, {
      status: 'out_for_delivery',
      assignedDeliveryAgent: agent.id,
      assignedDeliveryAgentName: agent.name,
      trackingUpdates: [
        ...order.trackingUpdates,
        {
          status: 'out_for_delivery',
          message: `Package assigned to ${agent.name}`,
          timestamp: new Date().toISOString()
        }
      ]
    });

    // Create notifications
    db.createNotification({
      userId: order.userId,
      title: 'Delivery Assigned',
      message: `Your order has been assigned to ${agent.name}`,
      type: 'delivery'
    });

    db.createNotification({
      userId: agentId,
      title: 'New Delivery Assignment',
      message: `You have been assigned order #${order.id.slice(0, 8)}`,
      type: 'delivery'
    });

    res.status(201).json({
      success: true,
      message: 'Delivery assigned successfully',
      data: delivery
    });
  } catch (error) {
    console.error('Delivery assignment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/delivery/:id/status
// @desc    Update delivery status
// @access  Private (Delivery Agent, Admin)
router.put('/:id/status', authMiddleware, authorize('delivery', 'admin'), (req, res) => {
  try {
    const { status, message, location } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }

    const delivery = db.getDeliveryById(req.params.id);

    if (!delivery) {
      return res.status(404).json({
        success: false,
        message: 'Delivery not found'
      });
    }

    // Check authorization
    if (req.user.role === 'delivery' && delivery.agentId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const trackingUpdate = {
      status,
      message: message || `Delivery status updated to ${status}`,
      timestamp: new Date().toISOString(),
      location: location || 'In Transit',
      updatedBy: req.user.name
    };

    const updatedDelivery = db.updateDelivery(req.params.id, {
      status,
      trackingHistory: [...delivery.trackingHistory, trackingUpdate]
    });

    // Update related order
    const order = db.getOrderById(delivery.orderId);
    if (order) {
      let orderStatus = order.status;
      
      if (status === 'delivered') {
        orderStatus = 'delivered';
        
        // Update delivery agent's completed deliveries count
        const agent = db.getUserById(delivery.agentId);
        db.updateUser(delivery.agentId, {
          completedDeliveries: (agent.completedDeliveries || 0) + 1
        });
      } else if (status === 'in_transit') {
        orderStatus = 'out_for_delivery';
      }

      db.updateOrder(delivery.orderId, {
        status: orderStatus,
        trackingUpdates: [
          ...order.trackingUpdates,
          {
            status: orderStatus,
            message: trackingUpdate.message,
            timestamp: trackingUpdate.timestamp
          }
        ]
      });

      // Create notification for customer
      db.createNotification({
        userId: order.userId,
        title: 'Delivery Update',
        message: trackingUpdate.message,
        type: 'delivery'
      });
    }

    res.json({
      success: true,
      message: 'Delivery status updated successfully',
      data: updatedDelivery
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/delivery/:id
// @desc    Get delivery details by ID
// @access  Private
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const delivery = db.getDeliveryById(req.params.id);

    if (!delivery) {
      return res.status(404).json({
        success: false,
        message: 'Delivery not found'
      });
    }

    // Check authorization
    const order = db.getOrderById(delivery.orderId);
    if (
      req.user.role !== 'admin' && 
      delivery.agentId !== req.user.id && 
      order?.userId !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: delivery
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
