const eventService = require('../services/event.service');

// ----------------------------------------------------------------------
// Event CRUD
// ----------------------------------------------------------------------
const getAllEvents = async (req, res) => {
  try {
    const result = await eventService.getAllEvents(req.query);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const getEventById = async (req, res) => {
  try {
    const data = await eventService.getEventById(req.params.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const createEvent = async (req, res) => {
  try {
    const data = await eventService.createEvent(req.body, req.user.id);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const updateEvent = async (req, res) => {
  try {
    const data = await eventService.updateEvent(req.params.id, req.body, req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const deleteEvent = async (req, res) => {
  try {
    await eventService.deleteEvent(req.params.id, req.user.id);
    res.json({ success: true, message: 'Event deleted' });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

// ----------------------------------------------------------------------
// Registration
// ----------------------------------------------------------------------
const registerForEvent = async (req, res) => {
  try {
    const result = await eventService.registerUser(req.params.id, req.user.id);
    res.status(201).json({ success: true, message: 'Registered successfully', data: result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const unregisterFromEvent = async (req, res) => {
  try {
    await eventService.unregisterUser(req.params.id, req.user.id);
    res.json({ success: true, message: 'Unregistered successfully' });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const getUserRegistrations = async (req, res) => {
  try {
    const data = await eventService.getUserRegistrations(req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ----------------------------------------------------------------------
// Attendance (admin)
// ----------------------------------------------------------------------
const getEventAttendance = async (req, res) => {
  try {
    const data = await eventService.getEventAttendance(req.params.eventId);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

/**
 * POST /events/:eventId/attendance/validate
 * Admin validates a member's QR without modifying attendance state.
 * Body: { qrData: "registrationId:userId:eventId" }
 */
const validateQr = async (req, res) => {
  try {
    const { qrData } = req.body;
    if (!qrData) throw { status: 400, message: 'qrData is required' };
    const result = await eventService.validateQr(req.params.eventId, qrData);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

/**
 * Smart QR scan — single endpoint that auto-detects CHECK_IN / CHECK_OUT / COMPLETED.
 * Body: { qrData: "registrationId:userId:eventId" }
 */
const scanAttendance = async (req, res) => {
  try {
    const { qrData } = req.body;
    if (!qrData) throw { status: 400, message: 'qrData is required' };

    const result = await eventService.scanAttendance(req.params.eventId, qrData, req.user?.id);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

// ----------------------------------------------------------------------
// Member self-reported attendance
// ----------------------------------------------------------------------
/**
 * POST /events/:eventId/attendance/self-checkin
 * Body: { time: "HH:mm" }
 * Member logs their own check-in time.
 */
const selfCheckIn = async (req, res) => {
  try {
    const { time } = req.body;
    if (!time) throw { status: 400, message: 'time is required (HH:mm)' };
    const result = await eventService.selfCheckIn(req.params.eventId, req.user.id, time);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

/**
 * POST /events/:eventId/attendance/self-checkout
 * Body: { time: "HH:mm" }
 * Member logs their own check-out time (also awards CPD).
 */
const selfCheckOut = async (req, res) => {
  try {
    const { time } = req.body;
    if (!time) throw { status: 400, message: 'time is required (HH:mm)' };
    const result = await eventService.selfCheckOut(req.params.eventId, req.user.id, time);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

/**
 * POST /events/:eventId/attendance/:registrationId/generate-qr
 * Admin generates or regenerates QR for a registration that is missing one.
 */
const generateQrForRegistration = async (req, res) => {
  try {
    const { registrationId } = req.params;
    const result = await eventService.generateQrForRegistration(parseInt(registrationId));
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

// Legacy individual check-in (kept for backwards compatibility)
const checkIn = async (req, res) => {
  try {
    const { registrationId } = req.body;
    if (!registrationId) throw { status: 400, message: 'registrationId is required' };
    const data = await eventService.checkIn(req.params.eventId, registrationId);
    res.json({ success: true, message: 'Checked in', data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

// Legacy individual check-out (kept for backwards compatibility)
const checkOut = async (req, res) => {
  try {
    const { registrationId } = req.body;
    if (!registrationId) throw { status: 400, message: 'registrationId is required' };
    const data = await eventService.checkOut(req.params.eventId, registrationId, req.user.id);
    res.json({ success: true, message: 'Checked out and CPD points awarded', data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

// ----------------------------------------------------------------------
// Receipt
// ----------------------------------------------------------------------
const getMyReceipt = async (req, res) => {
  try {
    const data = await eventService.getMyReceipt(req.params.eventId, req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const getReceiptForRegistration = async (req, res) => {
  try {
    const { registrationId } = req.body;
    if (!registrationId) throw { status: 400, message: 'registrationId is required' };
    const data = await eventService.getReceiptForRegistration(req.params.eventId, registrationId, req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

// Innovation 3: Smart event recommendations
const getRecommendedEvents = async (req, res) => {
  try {
    const result = await eventService.getRecommendedEvents(req.user.id);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

// Innovation: Waitlist
const joinWaitlist = async (req, res) => {
  try {
    const data = await eventService.joinWaitlist(req.params.id, req.user.id);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const leaveWaitlist = async (req, res) => {
  try {
    await eventService.leaveWaitlist(req.params.id, req.user.id);
    res.json({ success: true, message: 'Removed from waitlist' });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const getWaitlistStatus = async (req, res) => {
  try {
    const data = await eventService.getWaitlistStatus(req.params.id, req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

/**
 * POST /events/:eventId/attendance/member-scan
 * Member scans the event QR code (displayed at venue) to self check-in or check-out.
 * Body: { qrData: "EVENT:123" }
 */
const memberScanEventQR = async (req, res) => {
  try {
    const { qrData } = req.body;
    if (!qrData) throw { status: 400, message: 'qrData is required' };
    const result = await eventService.memberScanEventQR(req.params.eventId, req.user.id, qrData);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

/**
 * POST /events/scan
 * Global member scan — body: { qrData: "EVENT:123" }
 * Extracts eventId from QR; auto-registers, checks in, or checks out.
 */
const globalMemberScan = async (req, res) => {
  try {
    const { qrData } = req.body;
    if (!qrData) throw { status: 400, message: 'qrData is required' };
    const result = await eventService.globalMemberScan(req.user.id, qrData);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

/**
 * POST /events/:eventId/generate-event-qr
 * Admin generates / regenerates the event-level QR code for an event.
 */
const generateEventQrCode = async (req, res) => {
  try {
    const result = await eventService.generateEventQrCode(req.params.eventId);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

/**
 * GET /events/:eventId/timed-qr[?window=30]
 * Admin fetches a fresh HMAC-signed timed QR code.
 * The QR is valid for `window` seconds (default 30). Not persisted — each
 * request generates a new short-lived code.
 */
const getTimedQR = async (req, res) => {
  try {
    const windowSeconds = req.query.window ? parseInt(req.query.window, 10) : undefined;
    const result = await eventService.getTimedEventQR(req.params.eventId, windowSeconds);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  unregisterFromEvent,
  getUserRegistrations,
  getEventAttendance,
  validateQr,
  scanAttendance,
  memberScanEventQR,
  globalMemberScan,
  generateEventQrCode,
  getTimedQR,
  selfCheckIn,
  selfCheckOut,
  generateQrForRegistration,
  checkIn,
  checkOut,
  getMyReceipt,
  getReceiptForRegistration,
  getRecommendedEvents,
  joinWaitlist,
  leaveWaitlist,
  getWaitlistStatus,
};
