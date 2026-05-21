const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/dues.controller');
const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

// Member
router.get('/my',        authenticate, ctrl.getMyDues);
router.post('/pay',      authenticate, ctrl.submitPayment);

// Admin
router.get('/',               authenticate, requireRole('admin'), ctrl.getAllPayments);
router.put('/:id/verify',     authenticate, requireRole('admin'), ctrl.verifyPayment);
router.post('/fix-pending',   authenticate, requireRole('admin'), ctrl.fixPending);

module.exports = router;
