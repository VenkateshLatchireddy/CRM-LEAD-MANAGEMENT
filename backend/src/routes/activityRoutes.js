const express = require('express');
const router = express.Router();
const { addActivity, listActivities } = require('../controllers/activityController');
const { requireAuth } = require('../middleware/auth');

// mounted at /api/leads
router.post('/:id/activities', requireAuth, addActivity);
router.get('/:id/activities', requireAuth, listActivities);

module.exports = router;
