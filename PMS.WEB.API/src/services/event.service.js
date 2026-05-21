const eventRepo       = require('../repositories/event.repository');
const auditRepo       = require('../repositories/audit.repository');
const qrService       = require('./qr.service');
const reputationSvc   = require('./reputation.service');

// ----------------------------------------------------------------------
// Event CRUD
// ----------------------------------------------------------------------
const getAllEvents = async (query) => eventRepo.findAllEvents(query);

const getEventById = async (id) => {
  const event = await eventRepo.findEventById(id);
  if (!event) throw { status: 404, message: 'Event not found' };
  return event;
};

const createEvent = async (data, adminId) => {
  if (!data.title || !data.event_date) throw { status: 400, message: 'title and event_date are required' };
  const id = await eventRepo.createEvent({ ...data, created_by: adminId });
  await auditRepo.log(adminId, `Created event: ${data.title}`);

  // Auto-generate event-level QR code for member self-check-in at venue
  try {
    const eq = await qrService.generateEventQR(id);
    await eventRepo.updateEventQR(id, eq.qrCode, eq.qrData);
  } catch (qrErr) {
    console.error('[Event QR] Failed to generate for event', id, qrErr.message);
    // Non-fatal
  }

  return id;
};

const updateEvent = async (id, data, adminId) => {
  const exists = await eventRepo.findEventById(id);
  if (!exists) throw { status: 404, message: 'Event not found' };
  await eventRepo.updateEvent(id, data);
  await auditRepo.log(adminId, `Updated event ID: ${id}`);
  return eventRepo.findEventById(id);
};

const deleteEvent = async (id, adminId) => {
  const exists = await eventRepo.findEventById(id);
  if (!exists) throw { status: 404, message: 'Event not found' };
  await eventRepo.softDeleteEvent(id);
  await auditRepo.log(adminId, `Soft-deleted event ID: ${id}`);
};

// ----------------------------------------------------------------------
// Registration
// ----------------------------------------------------------------------
const registerUser = async (eventId, userId) => {
  const event = await eventRepo.findEventById(eventId);
  if (!event)                                         throw { status: 404, message: 'Event not found' };
  if (event.status === 'completed')                   throw { status: 400, message: 'Event already completed' };
  if (event.max_slots && event.enrolled >= event.max_slots) throw { status: 400, message: 'Event is fully booked' };

  const existing = await eventRepo.findRegistration(eventId, userId);
  if (existing) throw { status: 409, message: 'Already registered for this event' };

  // Create registration
  const registrationId = await eventRepo.createRegistration(eventId, userId);

  // Generate and store QR code immediately (format: registrationId:userId:eventId)
  try {
    const qr = await qrService.generateRegistrationQR(registrationId, userId, eventId);
    await eventRepo.createRegistrationQr(registrationId, qr.qrCode, qr.qrData);
  } catch (qrErr) {
    console.error('[QR Generation] Failed for registration', registrationId, qrErr.message);
    // Non-fatal — registration still succeeded
  }

  return { id: registrationId, event_id: eventId, user_id: userId };
};

const unregisterUser = async (eventId, userId) => {
  const registration = await eventRepo.findRegistration(eventId, userId);
  if (!registration) throw { status: 404, message: 'Registration not found' };
  if (registration.check_in_time) throw { status: 400, message: 'Cannot unregister after check-in' };
  await eventRepo.deleteRegistration(registration.id);

  // Auto-promote first waitlisted member
  const promoted = await eventRepo.promoteFromWaitlist(eventId);
  if (promoted) {
    try {
      const regId = await eventRepo.createRegistration(eventId, promoted.user_id);
      const qr = await qrService.generateRegistrationQR(regId, promoted.user_id, parseInt(eventId));
      await eventRepo.createRegistrationQr(regId, qr.qrCode, qr.qrData);
      await auditRepo.log(promoted.user_id, `Auto-promoted from waitlist for event ${eventId}`);
    } catch (e) {
      console.error('[Waitlist Promote]', e.message);
    }
  }
};

const getUserRegistrations = async (userId) => {
  return eventRepo.findRegistrationsByUser(userId);
};

// ----------------------------------------------------------------------
// Attendance
// ----------------------------------------------------------------------
const getEventAttendance = async (eventId) => {
  const event = await eventRepo.findEventById(eventId);
  if (!event) throw { status: 404, message: 'Event not found' };
  return eventRepo.findRegistrationsWithUserDetails(eventId);
};

/**
 * Validate QR only — confirms member is registered for this event.
 * Does NOT modify any DB state. Used by admin to authenticate a member's QR.
 * QR format: "registrationId:userId:eventId"
 */
const validateQr = async (eventId, qrData) => {
  const parts = qrData.split(':');
  if (parts.length < 3) throw { status: 400, message: 'Invalid QR format' };

  const [registrationId, userId, qrEventId] = parts.map(Number);
  if (isNaN(registrationId) || isNaN(userId) || isNaN(qrEventId)) {
    throw { status: 400, message: 'QR contains invalid data' };
  }

  if (qrEventId !== parseInt(eventId)) {
    throw { status: 400, message: `QR belongs to event #${qrEventId}, not this event (#${eventId})` };
  }

  const reg = await eventRepo.findRegistrationByQr(registrationId, userId, qrEventId);
  if (!reg) throw { status: 404, message: 'Member is not registered for this event' };

  return {
    valid: true,
    member: {
      user_name: reg.user_name,
      email: reg.email,
    },
    attendance: {
      status: reg.attendance_status || (reg.check_out_time ? 'completed' : reg.check_in_time ? 'checked_in' : 'registered'),
      checkInTime: reg.check_in_time,
      checkOutTime: reg.check_out_time,
    },
  };
};

/**
 * Smart QR scan — backend determines CHECK_IN / CHECK_OUT / COMPLETED automatically.
 * QR format: "registrationId:userId:eventId"
 */
const scanAttendance = async (eventId, qrData, adminId) => {
  const parts = qrData.split(':');
  if (parts.length < 3) throw { status: 400, message: 'Invalid QR code format. Expected registrationId:userId:eventId' };

  const [registrationId, userId, qrEventId] = parts.map(Number);
  if (isNaN(registrationId) || isNaN(userId) || isNaN(qrEventId)) {
    throw { status: 400, message: 'QR code contains invalid numeric data' };
  }

  if (qrEventId !== parseInt(eventId)) {
    throw { status: 400, message: `QR code is for event #${qrEventId}, not this event (#${eventId})` };
  }

  const reg = await eventRepo.findRegistrationByQr(registrationId, userId, qrEventId);
  if (!reg) throw { status: 404, message: 'Member not registered for this event or QR is invalid' };

  let action;

  if (!reg.check_in_time) {
    // First scan → CHECK IN
    await eventRepo.checkIn(reg.id);
    action = 'CHECK_IN';
    if (adminId) await auditRepo.log(adminId, `Check-in: user ${userId} for event ${eventId}`);
  } else if (!reg.check_out_time) {
    // Second scan → CHECK OUT + CPD credit
    await eventRepo.checkOut(reg.id);

    const event = await eventRepo.findEventById(eventId);
    if (event && event.cpd_units > 0 && !reg.receipt_generated) {
      await eventRepo.awardCpdPoints(reg.user_id, event.cpd_units);
      await eventRepo.markReceiptGenerated(reg.id);
      if (adminId) await auditRepo.log(adminId, `CPD credited: ${event.cpd_units} units to user ${userId} for event ${eventId}`);
    }
    action = 'CHECK_OUT';
    // Award reputation points (fire-and-forget — never block the response)
    reputationSvc.awardPoints(userId, 'event_attended', reg.id).catch(() => {});
  } else {
    // Already completed
    action = 'COMPLETED';
  }

  // Return refreshed registration with member details
  const updated = await eventRepo.findRegistrationByQr(registrationId, userId, qrEventId);
  return { action, member: updated || reg };
};

// ----------------------------------------------------------------------
// Member self-reported attendance (member logs their own times)
// ----------------------------------------------------------------------
const selfCheckIn = async (eventId, userId, timeStr) => {
  const registration = await eventRepo.findRegistration(eventId, userId);
  if (!registration) throw { status: 404, message: 'Registration not found' };
  if (registration.check_in_time) throw { status: 400, message: 'Already checked in' };

  const datetime = _buildDatetime(timeStr);
  await eventRepo.selfCheckIn(registration.id, datetime);
  return { action: 'SELF_CHECK_IN', time: datetime };
};

const selfCheckOut = async (eventId, userId, timeStr) => {
  const registration = await eventRepo.findRegistration(eventId, userId);
  if (!registration) throw { status: 404, message: 'Registration not found' };
  if (!registration.check_in_time) throw { status: 400, message: 'Must check in first' };
  if (registration.check_out_time) throw { status: 400, message: 'Already checked out' };

  const datetime = _buildDatetime(timeStr);
  await eventRepo.selfCheckOut(registration.id, datetime);

  // Award CPD points
  const event = await eventRepo.findEventById(eventId);
  if (event && event.cpd_units > 0 && !registration.receipt_generated) {
    await eventRepo.awardCpdPoints(registration.user_id, event.cpd_units);
    await eventRepo.markReceiptGenerated(registration.id);
  }

  return { action: 'SELF_CHECK_OUT', time: datetime, cpdUnits: event?.cpd_units || 0 };
};

// Build a MySQL datetime string from user-submitted time like "09:30"
const _buildDatetime = (timeStr) => {
  const [hh, mm] = (timeStr || '').split(':').map(Number);
  if (isNaN(hh) || isNaN(mm)) throw { status: 400, message: 'Invalid time format. Expected HH:mm' };
  const d = new Date();
  d.setHours(hh, mm, 0, 0);
  return d.toISOString().slice(0, 19).replace('T', ' ');
};

// Legacy individual check-in (kept for backwards compatibility)
const checkIn = async (eventId, registrationId) => {
  const registration = await eventRepo.findRegistrationById(registrationId);
  if (!registration)                                    throw { status: 404, message: 'Registration not found' };
  if (registration.event_id !== parseInt(eventId))      throw { status: 400, message: 'Registration belongs to a different event' };
  if (registration.check_in_time)                       throw { status: 400, message: 'Already checked in' };

  const now = new Date();
  await eventRepo.updateRegistrationCheckIn(registrationId, now);
  return { ...registration, check_in_time: now };
};

// Legacy individual check-out (kept for backwards compatibility)
const checkOut = async (eventId, registrationId, adminId) => {
  const registration = await eventRepo.findRegistrationById(registrationId);
  if (!registration)                                    throw { status: 404, message: 'Registration not found' };
  if (registration.event_id !== parseInt(eventId))      throw { status: 400, message: 'Registration belongs to a different event' };
  if (!registration.check_in_time)                      throw { status: 400, message: 'Not checked in yet' };
  if (registration.check_out_time)                      throw { status: 400, message: 'Already checked out' };

  const now = new Date();
  await eventRepo.updateRegistrationCheckOut(registrationId, now);

  if (!registration.receipt_generated) {
    const event = await eventRepo.findEventById(eventId);
    if (event && event.cpd_units > 0) {
      await eventRepo.awardCpdPoints(registration.user_id, event.cpd_units);
    }
    await eventRepo.markReceiptGenerated(registrationId);
    if (adminId) await auditRepo.log(adminId, `Awarded ${event?.cpd_units || 0} CPD units to user ${registration.user_id} for event ${eventId}`);
  }

  return { ...registration, check_out_time: now, receipt_generated: 1 };
};

// ----------------------------------------------------------------------
// QR Generation / Regeneration (admin trigger)
// ----------------------------------------------------------------------
/**
 * Generate (or regenerate) a QR for a specific registration.
 * Safe to call on existing registrations — overwrites old value.
 */
const generateQrForRegistration = async (registrationId) => {
  const reg = await eventRepo.findRegistrationById(registrationId);
  if (!reg) throw { status: 404, message: 'Registration not found' };

  const qr = await qrService.generateRegistrationQR(reg.id, reg.user_id, reg.event_id);
  await eventRepo.createRegistrationQr(reg.id, qr.qrCode, qr.qrData);
  return { qrCode: qr.qrCode, qrData: qr.qrData };
};

// ----------------------------------------------------------------------
// Receipt
// ----------------------------------------------------------------------
const getMyReceipt = async (eventId, userId) => {
  const data = await eventRepo.findMemberReceiptData(eventId, userId);
  if (!data)               throw { status: 404, message: 'No registration found for this event' };
  if (!data.check_out_time) throw { status: 400, message: 'Attendance not yet completed. Check out first.' };
  return _buildReceiptPayload(data);
};

const getReceiptForRegistration = async (eventId, registrationId, adminId) => {
  const registration = await eventRepo.findRegistrationById(registrationId);
  if (!registration)                                  throw { status: 404, message: 'Registration not found' };
  if (registration.event_id !== parseInt(eventId))    throw { status: 400, message: 'Registration belongs to a different event' };
  if (!registration.check_out_time)                   throw { status: 400, message: 'Member has not checked out yet' };

  const data = await eventRepo.findMemberReceiptData(eventId, registration.user_id);
  if (!data) throw { status: 404, message: 'Receipt data not found' };
  if (adminId) await auditRepo.log(adminId, `Generated receipt for registration ${registrationId}`);
  return _buildReceiptPayload(data);
};

const _buildReceiptPayload = (data) => {
  const year = new Date(data.event_date).getFullYear();
  const receiptNumber = `PMS-${year}-${String(data.registration_id).padStart(6, '0')}`;
  return {
    receiptNumber,
    memberName:  data.member_name?.trim() || data.email,
    email:       data.email,
    eventTitle:  data.event_title,
    eventDate:   data.event_date,
    eventTime:   data.event_time,
    venue:       data.location,
    cpdUnits:    data.cpd_units,
    checkInTime: data.check_in_time,
    checkOutTime: data.check_out_time,
    registrationId: data.registration_id,
  };
};

// ----------------------------------------------------------------------
// Innovation 3: Smart Event Recommendations
// ----------------------------------------------------------------------
const getRecommendedEvents = async (userId) => {
  return eventRepo.findRecommendedEvents(userId);
};

// ----------------------------------------------------------------------
// Innovation: Waitlist
// ----------------------------------------------------------------------
const joinWaitlist = async (eventId, userId) => {
  const event = await eventRepo.findEventById(eventId);
  if (!event) throw { status: 404, message: 'Event not found' };
  if (event.status === 'completed') throw { status: 400, message: 'Event already completed' };

  const alreadyRegistered = await eventRepo.findRegistration(eventId, userId);
  if (alreadyRegistered) throw { status: 409, message: 'Already registered — no need to join waitlist' };

  const existing = await eventRepo.findWaitlistEntry(eventId, userId);
  if (existing) throw { status: 409, message: 'Already on waitlist' };

  // If spots are available, register directly
  if (!event.max_slots || event.enrolled < event.max_slots) {
    throw { status: 400, message: 'Spots still available — please register directly' };
  }

  const { id, position } = await eventRepo.addToWaitlist(eventId, userId);
  await auditRepo.log(userId, `Joined waitlist for event ${eventId} at position ${position}`);
  return { id, position };
};

const leaveWaitlist = async (eventId, userId) => {
  const existing = await eventRepo.findWaitlistEntry(eventId, userId);
  if (!existing) throw { status: 404, message: 'Not on waitlist for this event' };
  await eventRepo.removeFromWaitlist(eventId, userId);
  await auditRepo.log(userId, `Left waitlist for event ${eventId}`);
};

const getWaitlistStatus = async (eventId, userId) => {
  const position = await eventRepo.getWaitlistPosition(eventId, userId);
  const count    = await eventRepo.getWaitlistCount(eventId);
  return { onWaitlist: position !== null, position, totalWaiting: count };
};

// ----------------------------------------------------------------------
// Member self-scan event QR (member scans the event QR displayed at venue)
// QR format: "EVENT:{eventId}"
//
// Smart auto-progression:
//   1. Not registered          → REGISTER (create registration + generate personal QR)
//   2. Registered, no check-in → CHECK_IN
//   3. Checked in, no check-out→ CHECK_OUT + award CPD
//   4. Fully completed         → COMPLETED (no-op)
// ----------------------------------------------------------------------
const memberScanEventQR = async (eventId, userId, qrData) => {
  // Validate QR format — must be "EVENT:{id}"
  const match = (qrData || '').trim().match(/^EVENT:(\d+)$/i);
  if (!match) throw { status: 400, message: 'Invalid event QR code' };

  const scannedEventId = parseInt(match[1]);
  if (scannedEventId !== parseInt(eventId)) {
    throw { status: 400, message: `This QR belongs to event #${scannedEventId}, not #${eventId}` };
  }

  const event = await eventRepo.findEventById(eventId);
  if (!event) throw { status: 404, message: 'Event not found' };
  if (event.status === 'completed') throw { status: 400, message: 'This event is already completed' };

  let registration = await eventRepo.findRegistration(eventId, userId);
  let action;

  // ── Step 1: Auto-register if not yet registered ──────────────────────
  if (!registration) {
    // Check slot availability
    if (event.max_slots && event.enrolled >= event.max_slots) {
      throw { status: 400, message: 'Event is fully booked — no slots available' };
    }

    const regId = await eventRepo.createRegistration(eventId, userId);
    // Generate personal registration QR (admin can still see it in the list)
    try {
      const regQr = await qrService.generateRegistrationQR(regId, userId, parseInt(eventId));
      await eventRepo.createRegistrationQr(regId, regQr.qrCode, regQr.qrData);
    } catch (e) {
      console.error('[QR] registration QR failed:', e.message);
    }
    await auditRepo.log(userId, `Registered for event ${eventId} via QR scan`);

    // Immediately also check in after registration
    registration = await eventRepo.findRegistration(eventId, userId);
    await eventRepo.checkIn(registration.id);
    await auditRepo.log(userId, `Auto check-in after QR registration for event ${eventId}`);
    action = 'REGISTERED_AND_CHECKED_IN';

  // ── Step 2: Already registered, not checked in yet ───────────────────
  } else if (!registration.check_in_time) {
    await eventRepo.checkIn(registration.id);
    await auditRepo.log(userId, `Self check-in for event ${eventId}`);
    action = 'CHECK_IN';

  // ── Step 3: Checked in, not checked out yet ───────────────────────────
  } else if (!registration.check_out_time) {
    await eventRepo.checkOut(registration.id);
    if (event.cpd_units > 0 && !registration.receipt_generated) {
      await eventRepo.awardCpdPoints(userId, event.cpd_units);
      await eventRepo.markReceiptGenerated(registration.id);
    }
    await auditRepo.log(userId, `Self check-out + ${event.cpd_units} CPD for event ${eventId}`);
    action = 'CHECK_OUT';

  // ── Step 4: Already fully completed ──────────────────────────────────
  } else {
    action = 'COMPLETED';
  }

  const updated = await eventRepo.findRegistration(eventId, userId);
  return {
    action,
    isRegistered: true,
    checkInTime:  updated.check_in_time,
    checkOutTime: updated.check_out_time,
    cpdUnits: event.cpd_units || 0,
    receiptGenerated: !!updated.receipt_generated,
    eventTitle: event.title,
  };
};

/**
 * Global member scan — extracts the eventId from the QR itself.
 *
 * Handles two formats:
 *   • Static  : "EVENT:{eventId}"                        (legacy)
 *   • Timed   : "EVENT:{eventId}:{expiresAt}:{hmac16}"   (Innovation 2)
 *
 * For the timed format the HMAC + expiry are validated before proceeding.
 * Body: { qrData: "EVENT:123" | "EVENT:123:1700000000000:abcdef1234567890" }
 */
const globalMemberScan = async (userId, qrData) => {
  const raw = (qrData || '').trim();
  const parts = raw.split(':');

  if (parts[0] !== 'EVENT' && parts[0].toUpperCase() !== 'EVENT') {
    throw { status: 400, message: 'Invalid event QR code' };
  }

  // ── Timed QR: 4-part format ───────────────────────────────────────────────
  if (parts.length === 4) {
    // Validate HMAC + expiry (throws if invalid/expired)
    const validated = qrService.validateTimedQR(raw);
    const eventId   = validated.eventId;
    // Re-use memberScanEventQR logic with a normalised "EVENT:{id}" payload
    // (the eventId is already authenticated by validateTimedQR)
    return memberScanEventQR(eventId, userId, `EVENT:${eventId}`);
  }

  // ── Static QR: 2-part format ─────────────────────────────────────────────
  const match = raw.match(/^EVENT:(\d+)$/i);
  if (!match) throw { status: 400, message: 'Invalid event QR code' };
  const eventId = match[1];
  return memberScanEventQR(eventId, userId, raw);
};

/**
 * Admin trigger: generate / regenerate event-level QR for an existing event.
 */
const generateEventQrCode = async (eventId) => {
  const event = await eventRepo.findEventById(eventId);
  if (!event) throw { status: 404, message: 'Event not found' };
  const eq = await qrService.generateEventQR(eventId);
  await eventRepo.updateEventQR(eventId, eq.qrCode, eq.qrData);
  return { qrCode: eq.qrCode, qrData: eq.qrData };
};

/**
 * Innovation 2 — Generate a fresh HMAC-signed timed event QR.
 * Does NOT persist to the DB — each request returns a brand-new short-lived code.
 * @param {number|string} eventId
 * @param {number} [windowSeconds]  validity window (default from QR_WINDOW_SECONDS env / 30)
 */
const getTimedEventQR = async (eventId, windowSeconds) => {
  const event = await eventRepo.findEventById(eventId);
  if (!event) throw { status: 404, message: 'Event not found' };
  return qrService.generateTimedEventQR(eventId, windowSeconds);
};

// ----------------------------------------------------------------------
// Exports
// ----------------------------------------------------------------------
module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerUser,
  unregisterUser,
  getUserRegistrations,
  getEventAttendance,
  validateQr,
  scanAttendance,
  selfCheckIn,
  selfCheckOut,
  generateQrForRegistration,
  checkIn,
  checkOut,
  getMyReceipt,
  getReceiptForRegistration,
  getRecommendedEvents,
  memberScanEventQR,
  globalMemberScan,
  generateEventQrCode,
  joinWaitlist,
  leaveWaitlist,
  getWaitlistStatus,
  getTimedEventQR,
};
