const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/auth');
const db = require('../data/database');

// @route   POST /api/services
// @desc    Create a new service request
// @access  Private (Customer)
router.post('/', authMiddleware, authorize('customer'), (req, res) => {
  try {
    const { productId, productName, issueType, description, preferredDate, address } = req.body;

    if (!productName || !issueType || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    const newService = db.createService({
      userId: req.user.id,
      productId: productId || null,
      productName,
      issueType,
      description,
      preferredDate: preferredDate || null,
      address,
      status: 'pending',
      priority: 'medium',
      statusHistory: [
        {
          status: 'pending',
          message: 'Service request created',
          timestamp: new Date().toISOString()
        }
      ]
    });

    // Create notification
    db.createNotification({
      userId: req.user.id,
      title: 'Service Request Created',
      message: `Your service request #${newService.id.slice(0, 8)} has been created`,
      type: 'service'
    });

    res.status(201).json({
      success: true,
      message: 'Service request created successfully',
      data: newService
    });
  } catch (error) {
    console.error('Service creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/services
// @desc    Get all service requests for logged-in user
// @access  Private
router.get('/', authMiddleware, (req, res) => {
  try {
    let services;

    if (req.user.role === 'customer') {
      services = db.getServicesByUserId(req.user.id);
    } else if (req.user.role === 'technician') {
      services = db.getServicesByTechnicianId(req.user.id);
    } else if (req.user.role === 'admin') {
      services = db.getAllServices();
    } else {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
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

// @route   GET /api/services/available
// @desc    Get available service requests (for technicians)
// @access  Private (Technician)
router.get('/available', authMiddleware, authorize('technician'), (req, res) => {
  try {
    const services = db.getAllServices().filter(s => 
      s.status === 'pending' && !s.technicianId
    );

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

// @route   GET /api/services/:id
// @desc    Get service request by ID
// @access  Private
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const service = db.getServiceById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service request not found'
      });
    }

    // Check authorization
    if (
      req.user.role !== 'admin' && 
      service.userId !== req.user.id && 
      service.technicianId !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: service
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/services/:id/assign
// @desc    Assign technician to service request
// @access  Private (Admin, Technician)
router.put('/:id/assign', authMiddleware, authorize('admin', 'technician'), (req, res) => {
  try {
    const service = db.getServiceById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service request not found'
      });
    }

    if (service.technicianId) {
      return res.status(400).json({
        success: false,
        message: 'Service request already assigned'
      });
    }

    const technicianId = req.user.role === 'technician' ? req.user.id : req.body.technicianId;

    if (!technicianId) {
      return res.status(400).json({
        success: false,
        message: 'Technician ID is required'
      });
    }

    const technician = db.getUserById(technicianId);

    if (!technician || technician.role !== 'technician') {
      return res.status(404).json({
        success: false,
        message: 'Technician not found'
      });
    }

    const statusUpdate = {
      status: 'assigned',
      message: `Service assigned to ${technician.name}`,
      timestamp: new Date().toISOString()
    };

    const updatedService = db.updateService(req.params.id, {
      status: 'assigned',
      technicianId,
      technicianName: technician.name,
      statusHistory: [...service.statusHistory, statusUpdate]
    });

    // Create notifications
    db.createNotification({
      userId: service.userId,
      title: 'Technician Assigned',
      message: `${technician.name} has been assigned to your service request`,
      type: 'service'
    });

    db.createNotification({
      userId: technicianId,
      title: 'New Service Assignment',
      message: `You have been assigned to service request #${service.id.slice(0, 8)}`,
      type: 'service'
    });

    res.json({
      success: true,
      message: 'Technician assigned successfully',
      data: updatedService
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/services/:id/status
// @desc    Update service request status
// @access  Private (Technician, Admin)
router.put('/:id/status', authMiddleware, authorize('technician', 'admin'), (req, res) => {
  try {
    const { status, message } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }

    const service = db.getServiceById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service request not found'
      });
    }

    // Check authorization
    if (req.user.role === 'technician' && service.technicianId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const statusUpdate = {
      status,
      message: message || `Service status updated to ${status}`,
      timestamp: new Date().toISOString(),
      updatedBy: req.user.name
    };

    const updatedService = db.updateService(req.params.id, {
      status,
      statusHistory: [...service.statusHistory, statusUpdate]
    });

    // Create notification for customer
    db.createNotification({
      userId: service.userId,
      title: 'Service Status Updated',
      message: statusUpdate.message,
      type: 'service'
    });

    res.json({
      success: true,
      message: 'Service status updated successfully',
      data: updatedService
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/services/:id/complete
// @desc    Mark service as completed
// @access  Private (Technician)
router.put('/:id/complete', authMiddleware, authorize('technician'), (req, res) => {
  try {
    const { resolution, cost } = req.body;

    const service = db.getServiceById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service request not found'
      });
    }

    if (service.technicianId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const statusUpdate = {
      status: 'completed',
      message: 'Service completed successfully',
      timestamp: new Date().toISOString(),
      updatedBy: req.user.name
    };

    const updatedService = db.updateService(req.params.id, {
      status: 'completed',
      resolution: resolution || 'Issue resolved',
      cost: cost || 0,
      completedAt: new Date().toISOString(),
      statusHistory: [...service.statusHistory, statusUpdate]
    });

    // Update technician's completed jobs count
    const technician = db.getUserById(req.user.id);
    db.updateUser(req.user.id, {
      completedJobs: (technician.completedJobs || 0) + 1
    });

    // Create notification
    db.createNotification({
      userId: service.userId,
      title: 'Service Completed',
      message: 'Your service request has been completed',
      type: 'service'
    });

    res.json({
      success: true,
      message: 'Service marked as completed',
      data: updatedService
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
