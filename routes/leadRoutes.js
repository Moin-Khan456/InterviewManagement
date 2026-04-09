const express = require('express');
const router = express.Router();
const leadController = require('../controller/leadController');

// Health check
router.get('/health', leadController.health);

// Get all leads with pagination and search
router.get('/', leadController.getAllLeads);

// Get single lead by ID
router.get('/:id', leadController.getLeadById);

// Create new lead
router.post('/', leadController.createLead);

// Update lead
router.put('/:id', leadController.updateLead);

// Delete single lead
router.delete('/:id', leadController.deleteLead);

// Bulk delete leads
router.post('/delete/bulk', leadController.bulkDeleteLeads);

module.exports = router;
