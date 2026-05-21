const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/event.controller');

const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');


// ─────────────────────────────────────────────
// MEMBER
// ─────────────────────────────────────────────

// User registrations
router.get(
  '/user/registrations',
  authenticate,
  ctrl.getUserRegistrations
);

// Register for event
router.post(
  '/:id/register',
  authenticate,
  ctrl.registerForEvent
);

// Unregister
router.delete(
  '/:id/unregister',
  authenticate,
  ctrl.unregisterFromEvent
);

// Innovation: Waitlist
router.get(    '/:id/waitlist/status', authenticate, ctrl.getWaitlistStatus);
router.post(   '/:id/waitlist',        authenticate, ctrl.joinWaitlist);
router.delete( '/:id/waitlist',        authenticate, ctrl.leaveWaitlist);

// Member receipt
router.get(
  '/:eventId/my-receipt',
  authenticate,
  ctrl.getMyReceipt
);

// Member self check-in (member enters their own check-in time)
router.post(
  '/:eventId/attendance/self-checkin',
  authenticate,
  ctrl.selfCheckIn
);

// Member self check-out (member enters their own check-out time)
router.post(
  '/:eventId/attendance/self-checkout',
  authenticate,
  ctrl.selfCheckOut
);

// Member scans the event QR code (displayed at venue) → register + check-in/out
// URL: /events/:eventId/attendance/member-scan  (eventId extracted from the QR itself too)
router.post(
  '/:eventId/attendance/member-scan',
  authenticate,
  ctrl.memberScanEventQR
);

// Global scan route — member just scans any event QR; eventId extracted from QR data
// URL: /events/scan  — body: { qrData: "EVENT:123" }
router.post(
  '/scan',
  authenticate,
  ctrl.globalMemberScan
);


// ─────────────────────────────────────────────
// SHARED
// ─────────────────────────────────────────────

// All events
router.get(
  '/',
  authenticate,
  ctrl.getAllEvents
);

// Innovation 3: Smart Recommendations — MUST be before /:id
router.get(
  '/recommended',
  authenticate,
  ctrl.getRecommendedEvents
);

// Single event
router.get(
  '/:id',
  authenticate,
  ctrl.getEventById
);


// ─────────────────────────────────────────────
// ADMIN EVENT CRUD
// ─────────────────────────────────────────────

router.post(
  '/',
  authenticate,
  requireRole('admin'),
  ctrl.createEvent
);

router.put(
  '/:id',
  authenticate,
  requireRole('admin'),
  ctrl.updateEvent
);

router.delete(
  '/:id',
  authenticate,
  requireRole('admin'),
  ctrl.deleteEvent
);


// ─────────────────────────────────────────────
// ADMIN ATTENDANCE
// ─────────────────────────────────────────────

// Attendance list — any authenticated user (admin reads all; in practice only admin navigates here)
router.get(
  '/:eventId/attendance',
  authenticate,
  ctrl.getEventAttendance
);

// Admin: validate QR only — no DB changes, just confirms membership
router.post(
  '/:eventId/attendance/validate',
  authenticate,
  requireRole('admin'),
  ctrl.validateQr
);

// Admin: generate / regenerate QR for a registration that's missing one
router.post(
  '/:eventId/attendance/:registrationId/generate-qr',
  authenticate,
  requireRole('admin'),
  ctrl.generateQrForRegistration
);

// NEW SMART QR SCAN ROUTE
router.post(
  '/:eventId/attendance/scan',
  authenticate,
  requireRole('admin'),
  ctrl.scanAttendance
);

// Receipt generation
router.post(
  '/:eventId/attendance/receipt',
  authenticate,
  requireRole('admin'),
  ctrl.getReceiptForRegistration
);

// Admin: generate / regenerate event-level QR code
router.post(
  '/:eventId/generate-event-qr',
  authenticate,
  requireRole('admin'),
  ctrl.generateEventQrCode
);

// Innovation 2: Timed / HMAC-signed QR code (admin only)
// GET /:eventId/timed-qr?window=30  — returns a fresh short-lived signed QR
router.get(
  '/:eventId/timed-qr',
  authenticate,
  requireRole('admin'),
  ctrl.getTimedQR
);

module.exports = router;