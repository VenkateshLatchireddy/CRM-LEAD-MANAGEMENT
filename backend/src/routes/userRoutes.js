const express = require('express');
const router = express.Router();
const { createUser, listUsers, getUser } = require('../controllers/userController');
const { requireAuth, requireRole } = require('../middleware/auth');

router.post('/', requireAuth, requireRole(['admin']), createUser);
router.get('/', requireAuth, requireRole(['admin','manager']), listUsers);
router.get('/:id', requireAuth, getUser);

module.exports = router;
