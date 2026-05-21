const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/survey.controller');
const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

// Member routes (must come before /:id to avoid conflicts)
router.get('/available',          authenticate, ctrl.getAvailable);
router.get('/completed',          authenticate, ctrl.getCompleted);
router.get('/:id/take',           authenticate, ctrl.getMemberSurvey);
router.post('/:id/respond',       authenticate, ctrl.submitResponse);

// Admin routes
router.get('/',                   authenticate, requireRole('admin'), ctrl.getAll);
router.post('/',                  authenticate, requireRole('admin'), ctrl.create);
router.get('/:id',                authenticate, requireRole('admin'), ctrl.getById);
router.put('/:id/status',         authenticate, requireRole('admin'), ctrl.setStatus);
router.delete('/:id',             authenticate, requireRole('admin'), ctrl.deleteSurvey);
router.get('/:id/responses',      authenticate, requireRole('admin'), ctrl.getResponses);

module.exports = router;
