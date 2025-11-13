const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/auth');
const db = require('../data/database');

// @route   GET /api/admin/dashboard
// @desc    Get admin dashboard statistics
// @access  Private (Admin only)
router.get('/dashboard', authMiddleware, authorize('admin'), (req, res) => {
  try {
    const users = db.getAllUsers();
    const orders = db.getAllOrders();
    const services = db.getAllServices();
    const payments = db.getAllPayments();
    const deliveries = db.getAllDeliveries();

    // Calculate statistics
    const stats = {
      users: {
        total: users.length,
        customers: users.filter(u => u.role === 'customer').length,
        technicians: users.filter(u => u.role === 'technician').length,
        deliveryAgents: users.filter(u => u.role === 'delivery').length,
        admins: users.filter(u => u.role === 'admin').length
      },
      orders: {
        total: orders.length,
        pending: orders.filter(o => o.status === 'pending').length,
        processing: orders.filter(o => o.status === 'processing').length,
        outForDelivery: orders.filter(o => o.status === 'out_for_delivery').length,
        delivered: orders.filter(o => o.status === 'delivered').length,
        cancelled: orders.filter(o => o.status === 'cancelled').length
      },
      services: {
        total: services.length,
        pending: services.filter(s => s.status === 'pending').length,
        assigned: services.filter(s => s.status === 'assigned').length,
        inProgress: services.filter(s => s.status === 'in_progress').length,
        completed: services.filter(s => s.status === 'completed').length
      },
      payments: {
        total: payments.length,
        completed: payments.filter(p => p.status === 'completed').length,
        failed: payments.filter(p => p.status === 'failed').length,
        refunded: payments.filter(p => p.status === 'refunded').length,
        totalRevenue: payments
          .filter(p => p.status === 'completed')
          .reduce((sum, p) => sum + p.amount, 0)
      },
      deliveries: {
        total: deliveries.length,
        assigned: deliveries.filter(d => d.status === 'assigned').length,
        inTransit: deliveries.filter(d => d.status === 'in_transit').length,
        delivered: deliveries.filter(d => d.status === 'delivered').length
      }
    };

    // Recent activity
    const recentOrders = orders
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    const recentServices = services
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    res.json({
      success: true,
      data: {
        stats,
        recentOrders,
        recentServices
      }
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/admin/users
// @desc    Get all users with filters
// @access  Private (Admin only)
router.get('/users', authMiddleware, authorize('admin'), (req, res) => {
  try {
    const { role, status, search } = req.query;
    let users = db.getAllUsers();

    // Apply filters
    if (role) {
      users = users.filter(u => u.role === role);
    }

    if (status) {
      users = users.filter(u => u.status === status);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      users = users.filter(u => 
        u.name.toLowerCase().includes(searchLower) ||
        u.email.toLowerCase().includes(searchLower) ||
        u.phone?.includes(searchLower)
      );
    }

    // Remove passwords from response
    const userData = users.map(({ password, ...user }) => user);

    res.json({
      success: true,
      count: userData.length,
      data: userData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/admin/orders
// @desc    Get all orders with filters
// @access  Private (Admin only)
router.get('/orders', authMiddleware, authorize('admin'), (req, res) => {
  try {
    const { status, startDate, endDate } = req.query;
    let orders = db.getAllOrders();

    // Apply filters
    if (status) {
      orders = orders.filter(o => o.status === status);
    }

    if (startDate) {
      orders = orders.filter(o => new Date(o.createdAt) >= new Date(startDate));
    }

    if (endDate) {
      orders = orders.filter(o => new Date(o.createdAt) <= new Date(endDate));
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

// @route   GET /api/admin/services
// @desc    Get all services with filters
// @access  Private (Admin only)
router.get('/services', authMiddleware, authorize('admin'), (req, res) => {
  try {
    const { status, priority } = req.query;
    let services = db.getAllServices();

    // Apply filters
    if (status) {
      services = services.filter(s => s.status === status);
    }

    if (priority) {
      services = services.filter(s => s.priority === priority);
    }

    res.json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/admin/payments
// @desc    Get all payments with analytics
// @access  Private (Admin only)
router.get('/payments', authMiddleware, authorize('admin'), (req, res) => {
  try {
    const { status, gateway, startDate, endDate } = req.query;
    let payments = db.getAllPayments();

    // Apply filters
    if (status) {
      payments = payments.filter(p => p.status === status);
    }

    if (gateway) {
      payments = payments.filter(p => p.gateway === gateway);
    }

    if (startDate) {
      payments = payments.filter(p => new Date(p.createdAt) >= new Date(startDate));
    }

    if (endDate) {
      payments = payments.filter(p => new Date(p.createdAt) <= new Date(endDate));
    }

    // Calculate analytics
    const analytics = {
      totalAmount: payments.reduce((sum, p) => sum + p.amount, 0),
      completedAmount: payments
        .filter(p => p.status === 'completed')
        .reduce((sum, p) => sum + p.amount, 0),
      refundedAmount: payments
        .filter(p => p.status === 'refunded')
        .reduce((sum, p) => sum + p.amount, 0),
      successRate: payments.length > 0
        ? (payments.filter(p => p.status === 'completed').length / payments.length * 100).toFixed(2)
        : 0
    };

    res.json({
      success: true,
      count: payments.length,
      analytics,
      data: payments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/admin/users/:id
// @desc    Update user details
// @access  Private (Admin only)
router.put('/users/:id', authMiddleware, authorize('admin'), (req, res) => {
  try {
    const updates = req.body;
    
    // Prevent password updates through this endpoint
    delete updates.password;

    const updatedUser = db.updateUser(req.params.id, updates);

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const { password, ...userData } = updatedUser;

    res.json({
      success: true,
      message: 'User updated successfully',
      data: userData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/admin/users/:id
// @desc    Delete a user
// @access  Private (Admin only)
router.delete('/users/:id', authMiddleware, authorize('admin'), (req, res) => {
  try {
    // Prevent admin from deleting themselves
    if (req.params.id === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete your own account'
      });
    }

    const deletedUser = db.deleteUser(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/admin/analytics/revenue
// @desc    Get revenue analytics
// @access  Private (Admin only)
router.get('/analytics/revenue', authMiddleware, authorize('admin'), (req, res) => {
  try {
    const { period = 'month' } = req.query;
    const payments = db.getAllPayments().filter(p => p.status === 'completed');

    const now = new Date();
    const analytics = {
      daily: 0,
      weekly: 0,
      monthly: 0,
      total: payments.reduce((sum, p) => sum + p.amount, 0)
    };

    const oneDayAgo = new Date(now - 24 * 60 * 60 * 1000);
    const oneWeekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);
    const oneMonthAgo = new Date(now - 30 * 24 * 60 * 60 * 1000);

    analytics.daily = payments
      .filter(p => new Date(p.createdAt) >= oneDayAgo)
      .reduce((sum, p) => sum + p.amount, 0);

    analytics.weekly = payments
      .filter(p => new Date(p.createdAt) >= oneWeekAgo)
      .reduce((sum, p) => sum + p.amount, 0);

    analytics.monthly = payments
      .filter(p => new Date(p.createdAt) >= oneMonthAgo)
      .reduce((sum, p) => sum + p.amount, 0);

    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/admin/analytics/performance
// @desc    Get performance analytics
// @access  Private (Admin only)
router.get('/analytics/performance', authMiddleware, authorize('admin'), (req, res) => {
  try {
    const orders = db.getAllOrders();
    const services = db.getAllServices();
    const technicians = db.getAllUsers().filter(u => u.role === 'technician');
    const deliveryAgents = db.getAllUsers().filter(u => u.role === 'delivery');

    const analytics = {
      orderFulfillmentRate: orders.length > 0
        ? (orders.filter(o => o.status === 'delivered').length / orders.length * 100).toFixed(2)
        : 0,
      serviceFulfillmentRate: services.length > 0
        ? (services.filter(s => s.status === 'completed').length / services.length * 100).toFixed(2)
        : 0,
      averageTechnicianRating: technicians.length > 0
        ? (technicians.reduce((sum, t) => sum + (t.rating || 0), 0) / technicians.length).toFixed(2)
        : 0,
      averageDeliveryRating: deliveryAgents.length > 0
        ? (deliveryAgents.reduce((sum, d) => sum + (d.rating || 0), 0) / deliveryAgents.length).toFixed(2)
        : 0,
      activeTechnicians: technicians.filter(t => t.status === 'available').length,
      activeDeliveryAgents: deliveryAgents.filter(d => d.status === 'available').length
    };

    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
