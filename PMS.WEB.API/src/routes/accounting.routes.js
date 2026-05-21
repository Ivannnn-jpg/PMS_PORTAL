const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/accounting.controller');
const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

// Both member and admin can view summary (member sees read-only overview)
router.get('/summary',  authenticate, ctrl.getSummary);
router.get('/monthly',  authenticate, ctrl.getMonthlyBreakdown);

// Admin: full CRUD on transactions
router.get('/',         authenticate, requireRole('admin'), ctrl.getAll);
router.post('/',        authenticate, requireRole('admin'), ctrl.create);
router.put('/:id',      authenticate, requireRole('admin'), ctrl.update);
router.delete('/:id',   authenticate, requireRole('admin'), ctrl.remove);

module.exports = router;
