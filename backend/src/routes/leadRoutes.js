const express = require('express');
const router = express.Router();
const { createLead, listLeads, getLead, updateLead, assignLead } = require('../controllers/leadController');
const { requireAuth } = require('../middleware/auth');

// /api/leads
router.post('/', requireAuth, createLead);
router.get('/', requireAuth, listLeads);
router.get('/:id', requireAuth, getLead);
router.put('/:id', requireAuth, updateLead);
router.put('/:id/assign', requireAuth, assignLead);

module.exports = router;
