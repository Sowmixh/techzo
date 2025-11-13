const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/auth');
const db = require('../data/database');

// Simulated payment gateway responses
const paymentGateways = {
  razorpay: { name: 'Razorpay', processingTime: 2000 },
  paytm: { name: 'Paytm', processingTime: 1500 },
  phonepe: { name: 'PhonePe', processingTime: 1800 },
  gpay: { name: 'Google Pay', processingTime: 1600 },
  paypal: { name: 'PayPal', processingTime: 2200 }
};

// @route   POST /api/payments/initiate
// @desc    Initiate a payment
// @access  Private (Customer)
router.post('/initiate', authMiddleware, authorize('customer'), async (req, res) => {
  try {
    const { orderId, amount, paymentMethod, gateway } = req.body;

    if (!orderId || !amount || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    const order = db.getOrderById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Create payment record
    const payment = db.createPayment({
      userId: req.user.id,
      orderId,
      amount,
      paymentMethod,
      gateway: gateway || 'razorpay',
      status: 'initiated',
      transactionId: `TXN${Date.now()}${Math.floor(Math.random() * 10000)}`,
      gatewayResponse: null
    });

    res.status(201).json({
      success: true,
      message: 'Payment initiated successfully',
      data: payment
    });
  } catch (error) {
    console.error('Payment initiation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/payments/process
// @desc    Process a payment (simulated)
// @access  Private (Customer)
router.post('/process', authMiddleware, authorize('customer'), async (req, res) => {
  try {
    const { paymentId, upiPin } = req.body;

    if (!paymentId) {
      return res.status(400).json({
        success: false,
        message: 'Payment ID is required'
      });
    }

    const payment = db.getPaymentById(paymentId);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    if (payment.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Simulate payment processing
    const gateway = paymentGateways[payment.gateway] || paymentGateways.razorpay;
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, gateway.processingTime));

    // 95% success rate simulation
    const isSuccess = Math.random() > 0.05;

    if (isSuccess) {
      // Update payment status
      const updatedPayment = db.updatePayment(paymentId, {
        status: 'completed',
        gatewayResponse: {
          status: 'success',
          gateway: gateway.name,
          transactionId: payment.transactionId,
          processedAt: new Date().toISOString()
        }
      });

      // Update order payment status
      const order = db.getOrderById(payment.orderId);
      if (order) {
        db.updateOrder(payment.orderId, {
          paymentStatus: 'completed',
          status: order.status === 'pending' ? 'processing' : order.status,
          trackingUpdates: [
            ...order.trackingUpdates,
            {
              status: 'payment_completed',
              message: 'Payment completed successfully',
              timestamp: new Date().toISOString()
            }
          ]
        });

        // Create notification
        db.createNotification({
          userId: payment.userId,
          title: 'Payment Successful',
          message: `Payment of ₹${payment.amount} completed successfully`,
          type: 'payment'
        });
      }

      res.json({
        success: true,
        message: 'Payment processed successfully',
        data: updatedPayment
      });
    } else {
      // Payment failed
      const updatedPayment = db.updatePayment(paymentId, {
        status: 'failed',
        gatewayResponse: {
          status: 'failed',
          gateway: gateway.name,
          error: 'Transaction declined by bank',
          processedAt: new Date().toISOString()
        }
      });

      // Create notification
      db.createNotification({
        userId: payment.userId,
        title: 'Payment Failed',
        message: 'Payment could not be processed. Please try again.',
        type: 'payment'
      });

      res.status(400).json({
        success: false,
        message: 'Payment processing failed',
        data: updatedPayment
      });
    }
  } catch (error) {
    console.error('Payment processing error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/payments
// @desc    Get all payments for user
// @access  Private
router.get('/', authMiddleware, (req, res) => {
  try {
    let payments;

    if (req.user.role === 'customer') {
      payments = db.getPaymentsByUserId(req.user.id);
    } else if (req.user.role === 'admin') {
      payments = db.getAllPayments();
    } else {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      count: payments.length,
      data: payments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/payments/:id
// @desc    Get payment by ID
// @access  Private
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const payment = db.getPaymentById(req.params.id);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    // Check authorization
    if (req.user.role !== 'admin' && payment.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: payment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/payments/refund
// @desc    Initiate a refund
// @access  Private (Admin)
router.post('/refund', authMiddleware, authorize('admin'), async (req, res) => {
  try {
    const { paymentId, reason } = req.body;

    if (!paymentId) {
      return res.status(400).json({
        success: false,
        message: 'Payment ID is required'
      });
    }

    const payment = db.getPaymentById(paymentId);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    if (payment.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Only completed payments can be refunded'
      });
    }

    // Simulate refund processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    const updatedPayment = db.updatePayment(paymentId, {
      status: 'refunded',
      refundReason: reason || 'Refund requested by admin',
      refundedAt: new Date().toISOString()
    });

    // Update order
    const order = db.getOrderById(payment.orderId);
    if (order) {
      db.updateOrder(payment.orderId, {
        paymentStatus: 'refunded',
        status: 'cancelled',
        trackingUpdates: [
          ...order.trackingUpdates,
          {
            status: 'refunded',
            message: 'Payment refunded',
            timestamp: new Date().toISOString()
          }
        ]
      });
    }

    // Create notification
    db.createNotification({
      userId: payment.userId,
      title: 'Refund Processed',
      message: `Refund of ₹${payment.amount} has been initiated`,
      type: 'payment'
    });

    res.json({
      success: true,
      message: 'Refund processed successfully',
      data: updatedPayment
    });
  } catch (error) {
    console.error('Refund error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/payments/gateways
// @desc    Get available payment gateways
// @access  Public
router.get('/gateways/list', (req, res) => {
  try {
    const gateways = Object.keys(paymentGateways).map(key => ({
      id: key,
      name: paymentGateways[key].name,
      available: true
    }));

    res.json({
      success: true,
      data: gateways
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
