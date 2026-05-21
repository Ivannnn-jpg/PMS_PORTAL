const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/announcement.controller');
const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

// 🔓 Members & admins can read active announcements
router.get('/active', authenticate, ctrl.getActive);
router.get('/:id', authenticate, ctrl.getById);

// 🔒 Admin only: full management
router.get('/', authenticate, requireRole('admin'), ctrl.getAll);
router.post('/', authenticate, requireRole('admin'), ctrl.create);
router.put('/:id', authenticate, requireRole('admin'), ctrl.update);
router.patch('/:id/pin', authenticate, requireRole('admin'), ctrl.togglePin);
router.patch('/:id/status', authenticate, requireRole('admin'), ctrl.toggleStatus);
router.delete('/:id', authenticate, requireRole('admin'), ctrl.remove);

module.exports = router;