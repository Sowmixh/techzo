const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/auth');
const db = require('../data/database');

// @route   POST /api/orders
// @desc    Create a new order
// @access  Private (Customer)
router.post('/', authMiddleware, authorize('customer'), (req, res) => {
  try {
    const { items, deliveryAddress, paymentMethod, totalAmount } = req.body;

    if (!items || !deliveryAddress || !totalAmount) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    const newOrder = db.createOrder({
      userId: req.user.id,
      items,
      deliveryAddress,
      paymentMethod: paymentMethod || 'COD',
      totalAmount,
      status: 'pending',
      paymentStatus: 'pending',
      trackingUpdates: [
        {
          status: 'pending',
          message: 'Order placed successfully',
          timestamp: new Date().toISOString()
        }
      ]
    });

    // Create notification
    db.createNotification({
      userId: req.user.id,
      title: 'Order Placed',
      message: `Your order #${newOrder.id.slice(0, 8)} has been placed successfully`,
      type: 'order'
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: newOrder
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/orders
// @desc    Get all orders for logged-in user
// @access  Private
router.get('/', authMiddleware, (req, res) => {
  try {
    let orders;

    if (req.user.role === 'customer') {
      orders = db.getOrdersByUserId(req.user.id);
    } else if (req.user.role === 'admin') {
      orders = db.getAllOrders();
    } else {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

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

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const order = db.getOrderById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check authorization
    if (req.user.role !== 'admin' && order.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private (Admin, Delivery)
router.put('/:id/status', authMiddleware, authorize('admin', 'delivery'), (req, res) => {
  try {
    const { status, message } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }

    const order = db.getOrderById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    const trackingUpdate = {
      status,
      message: message || `Order status updated to ${status}`,
      timestamp: new Date().toISOString(),
      updatedBy: req.user.name
    };

    const updatedOrder = db.updateOrder(req.params.id, {
      status,
      trackingUpdates: [...order.trackingUpdates, trackingUpdate]
    });

    // Create notification for customer
    db.createNotification({
      userId: order.userId,
      title: 'Order Status Updated',
      message: trackingUpdate.message,
      type: 'order'
    });

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: updatedOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/orders/:id/cancel
// @desc    Cancel an order
// @access  Private (Customer, Admin)
router.put('/:id/cancel', authMiddleware, authorize('customer', 'admin'), (req, res) => {
  try {
    const order = db.getOrderById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check authorization
    if (req.user.role === 'customer' && order.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Check if order can be cancelled
    if (['delivered', 'cancelled'].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: `Order cannot be cancelled (current status: ${order.status})`
      });
    }

    const trackingUpdate = {
      status: 'cancelled',
      message: 'Order cancelled by user',
      timestamp: new Date().toISOString(),
      updatedBy: req.user.name
    };

    const updatedOrder = db.updateOrder(req.params.id, {
      status: 'cancelled',
      trackingUpdates: [...order.trackingUpdates, trackingUpdate]
    });

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      data: updatedOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
