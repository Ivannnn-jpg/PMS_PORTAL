const express = require('express');
const router = express.Router();
const eventService = require('../services/event.service'); // your integrated service
const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
// Middleware to extract admin/user id from JWT (example)
const getUserId = (req) => req.user?.id; // adjust based on your auth

// ----- Event CRUD -----
router.get('/', async (req, res) => {
  try {
    const result = await eventService.getAllEvents(req.query);
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const event = await eventService.getEventById(parseInt(req.params.id));
    res.json({ success: true, data: event });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const adminId = getUserId(req); // from auth token
    const event = await eventService.createEvent(req.body, adminId);
    res.status(201).json({ success: true, data: event });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const adminId = getUserId(req);
    const event = await eventService.updateEvent(parseInt(req.params.id), req.body, adminId);
    res.json({ success: true, data: event });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const adminId = getUserId(req);
    await eventService.deleteEvent(parseInt(req.params.id), adminId);
    res.json({ success: true, message: 'Event deleted' });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

// ----- Registration endpoints -----
router.post('/:eventId/register', async (req, res) => {
  try {
    const userId = getUserId(req); // user registering themselves
    const result = await eventService.registerUser(parseInt(req.params.eventId), userId);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

router.delete('/:eventId/register', async (req, res) => {
  try {
    const userId = getUserId(req);
    await eventService.unregisterUser(parseInt(req.params.eventId), userId);
    res.json({ success: true, message: 'Unregistered' });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

router.get('/user/registrations', async (req, res) => {
  try {
    const userId = getUserId(req);
    const registrations = await eventService.getUserRegistrations(userId);
    res.json({ success: true, data: registrations });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

router.get('/:eventId/attendance', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const attendees = await eventService.getEventAttendance(parseInt(req.params.eventId));
    res.json({ success: true, data: attendees });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

router.post('/:eventId/attendance/checkin', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const { registrationId } = req.body;
    if (!registrationId) throw { status: 400, message: 'registrationId is required' };
    const updated = await eventService.checkIn(parseInt(req.params.eventId), registrationId);
    res.json({ success: true, data: updated, message: 'Checked in' });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

router.post('/:eventId/attendance/checkout', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const { registrationId } = req.body;
    if (!registrationId) throw { status: 400, message: 'registrationId is required' };
    const updated = await eventService.checkOut(parseInt(req.params.eventId), registrationId, req.user.id);
    res.json({ success: true, data: updated, message: 'Checked out' });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

router.post('/:eventId/attendance/receipt', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const { registrationId } = req.body;
    if (!registrationId) throw { status: 400, message: 'registrationId is required' };
    const data = await eventService.getReceiptForRegistration(parseInt(req.params.eventId), registrationId, req.user.id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message });
  }
});

module.exports = router;