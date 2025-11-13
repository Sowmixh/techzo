const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/auth');
const db = require('../data/database');

// @route   GET /api/technicians
// @desc    Get all technicians
// @access  Private (Admin)
router.get('/', authMiddleware, authorize('admin'), (req, res) => {
  try {
    const technicians = db.getAllUsers().filter(u => u.role === 'technician');
    
    // Remove passwords from response
    const technicianData = technicians.map(({ password, ...tech }) => tech);

    res.json({
      success: true,
      count: technicianData.length,
      data: technicianData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/technicians/available
// @desc    Get available technicians
// @access  Private
router.get('/available', authMiddleware, (req, res) => {
  try {
    const technicians = db.getAllUsers().filter(u => 
      u.role === 'technician' && u.status === 'available'
    );
    
    // Remove passwords from response
    const technicianData = technicians.map(({ password, ...tech }) => tech);

    res.json({
      success: true,
      count: technicianData.length,
      data: technicianData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/technicians/:id
// @desc    Get technician by ID
// @access  Private
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const technician = db.getUserById(req.params.id);

    if (!technician || technician.role !== 'technician') {
      return res.status(404).json({
        success: false,
        message: 'Technician not found'
      });
    }

    const { password, ...technicianData } = technician;

    res.json({
      success: true,
      data: technicianData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/technicians/:id/status
// @desc    Update technician status
// @access  Private (Technician, Admin)
router.put('/:id/status', authMiddleware, authorize('technician', 'admin'), (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !['available', 'busy', 'offline'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Valid status is required (available, busy, offline)'
      });
    }

    // Check authorization
    if (req.user.role === 'technician' && req.params.id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const technician = db.getUserById(req.params.id);

    if (!technician || technician.role !== 'technician') {
      return res.status(404).json({
        success: false,
        message: 'Technician not found'
      });
    }

    const updatedTechnician = db.updateUser(req.params.id, { status });
    const { password, ...technicianData } = updatedTechnician;

    res.json({
      success: true,
      message: 'Technician status updated successfully',
      data: technicianData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/technicians/:id/stats
// @desc    Get technician statistics
// @access  Private
router.get('/:id/stats', authMiddleware, (req, res) => {
  try {
    const technician = db.getUserById(req.params.id);

    if (!technician || technician.role !== 'technician') {
      return res.status(404).json({
        success: false,
        message: 'Technician not found'
      });
    }

    const services = db.getServicesByTechnicianId(req.params.id);

    const stats = {
      totalJobs: technician.completedJobs || 0,
      activeJobs: services.filter(s => ['assigned', 'in_progress'].includes(s.status)).length,
      completedJobs: services.filter(s => s.status === 'completed').length,
      rating: technician.rating || 0,
      status: technician.status || 'available',
      specialization: technician.specialization || 'General'
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/technicians/:id/rating
// @desc    Update technician rating
// @access  Private (Customer who has completed service)
router.put('/:id/rating', authMiddleware, authorize('customer'), (req, res) => {
  try {
    const { rating, serviceId } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }

    if (!serviceId) {
      return res.status(400).json({
        success: false,
        message: 'Service ID is required'
      });
    }

    const service = db.getServiceById(serviceId);

    if (!service || service.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    if (service.technicianId !== req.params.id) {
      return res.status(400).json({
        success: false,
        message: 'Technician ID does not match service'
      });
    }

    if (service.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Can only rate completed services'
      });
    }

    const technician = db.getUserById(req.params.id);

    if (!technician || technician.role !== 'technician') {
      return res.status(404).json({
        success: false,
        message: 'Technician not found'
      });
    }

    // Calculate new average rating
    const currentRating = technician.rating || 0;
    const completedJobs = technician.completedJobs || 0;
    const newRating = ((currentRating * completedJobs) + rating) / (completedJobs + 1);

    const updatedTechnician = db.updateUser(req.params.id, {
      rating: Math.round(newRating * 10) / 10 // Round to 1 decimal
    });

    // Update service with rating
    db.updateService(serviceId, {
      rating,
      ratedAt: new Date().toISOString()
    });

    const { password, ...technicianData } = updatedTechnician;

    res.json({
      success: true,
      message: 'Rating submitted successfully',
      data: technicianData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
