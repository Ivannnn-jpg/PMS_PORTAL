const express             = require('express');
const router              = express.Router();
const dashboardController = require('../controllers/dashboard.controller');
const authenticate        = require('../middlewares/auth.middleware');
const { requireRole }     = require('../middlewares/role.middleware');

const adminOnly = [authenticate, requireRole('admin')];

router.get('/stats',      ...adminOnly, dashboardController.getStats);
router.get('/growth',     ...adminOnly, dashboardController.getMembershipGrowth);
router.get('/revenue',    ...adminOnly, dashboardController.getRevenueByMonth);
router.get('/members',    ...adminOnly, dashboardController.getRecentMembers);
router.get('/activity',   ...adminOnly, dashboardController.getRecentActivity);

module.exports = router;
