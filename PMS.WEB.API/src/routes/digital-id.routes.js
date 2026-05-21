const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/digital-id.controller');
const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

// Member routes
router.post('/request',   authenticate, ctrl.requestDigitalId);
router.get('/my',         authenticate, ctrl.getMyDigitalId);

// Admin routes
router.get('/',            authenticate, requireRole('admin'), ctrl.getAllRequests);
router.put('/:id/approve', authenticate, requireRole('admin'), ctrl.approveRequest);
router.put('/:id/reject',  authenticate, requireRole('admin'), ctrl.rejectRequest);

module.exports = router;
