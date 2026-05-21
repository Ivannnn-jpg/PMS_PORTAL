const express = require('express');
const router = express.Router();
const cpdController = require('../controllers/cpd.controller');
const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

// Innovation 4: CPD Compliance Alert Status
router.get('/alert-status', authenticate, cpdController.getCpdAlertStatus);

router.get('/history', authenticate, cpdController.getMemberCpdHistory);

router.get('/activities', authenticate, cpdController.getAllActivities);
router.get('/activities/:id', authenticate, cpdController.getActivityById);
router.post('/activities', authenticate, requireRole('admin'), cpdController.createActivity);
router.put('/activities/:id', authenticate, requireRole('admin'), cpdController.updateActivity);
router.delete('/activities/:id', authenticate, requireRole('admin'), cpdController.deleteActivity);
router.get('/participation/history', authenticate, cpdController.getMemberCpdHistory);
router.post('/participation', authenticate, cpdController.registerAttendance);
router.get('/participation/my', authenticate, cpdController.getMyParticipation);
router.get('/participation/activity/:activityId', authenticate, requireRole('admin'), cpdController.getActivityAttendees);

router.get('/records/my', authenticate, cpdController.getMyRecord);
router.get('/records/:userId', authenticate, requireRole('admin'), cpdController.getUserRecord);
router.post('/records/:userId/recalculate', authenticate, requireRole('admin'), cpdController.recalculateRecord);

router.get('/requirements', authenticate, cpdController.getRequirements);
router.post('/requirements', authenticate, requireRole('admin'), cpdController.setRequirement);

// ── Member: submit / list own CPD credit requests ────────────────
router.post('/submissions/request', authenticate, cpdController.submitCpdRequest);
router.get('/submissions/my',       authenticate, cpdController.getMySubmissions);

// ── Admin: review individual CPD submission requests ─────────────
router.get('/submissions',            authenticate, requireRole('admin'), cpdController.getAllSubmissions);
router.get('/submissions/:id',        authenticate, requireRole('admin'), cpdController.getSubmissionById);
router.put('/submissions/:id/review', authenticate, requireRole('admin'), cpdController.reviewSubmission);

module.exports = router;
