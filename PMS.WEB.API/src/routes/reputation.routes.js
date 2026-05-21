const express      = require('express');
const router       = express.Router();
const authenticate = require('../middlewares/auth.middleware');
const ctrl         = require('../controllers/reputation.controller');

// All routes require authentication
router.use(authenticate);

// Member endpoints
router.get('/my',          ctrl.getMyReputation);
router.get('/leaderboard', ctrl.getLeaderboard);
router.get('/badges',      ctrl.getAllBadges);

// Admin / internal
router.post('/award',              ctrl.awardPoints);
router.post('/recalculate/:userId', ctrl.recalculate);

module.exports = router;
