const QRCode = require('qrcode');
const crypto = require('crypto');

// Secret key for HMAC signing — set QR_SECRET in .env (falls back to a dev default)
const QR_SECRET = process.env.QR_SECRET || 'pms-qr-hmac-dev-secret';

// Default validity window in seconds (overridable via env)
const DEFAULT_WINDOW = parseInt(process.env.QR_WINDOW_SECONDS || '30', 10);

/**
 * Generate a per-registration QR (member shows this to admin).
 * Format: "registrationId:userId:eventId"
 */
const generateRegistrationQR = async (registrationId, userId, eventId) => {
  const qrData = `${registrationId}:${userId}:${eventId}`;
  const qrCode = await QRCode.toDataURL(qrData, {
    errorCorrectionLevel: 'H',
    margin: 2,
    width: 300,
  });
  return { qrData, qrCode };
};

/**
 * Generate a static event-level QR (displayed at venue; members scan this).
 * Format: "EVENT:{eventId}"
 */
const generateEventQR = async (eventId) => {
  const qrData = `EVENT:${eventId}`;
  const qrCode = await QRCode.toDataURL(qrData, {
    errorCorrectionLevel: 'H',
    margin: 2,
    width: 400,
  });
  return { qrData, qrCode };
};

// ─────────────────────────────────────────────────────────────────────────────
// INNOVATION 2 — Timed / HMAC-signed Event QR
//
// QR format: "EVENT:{eventId}:{expiresAt}:{hmac16}"
//   • expiresAt  — Unix timestamp (ms) when the code expires
//   • hmac16     — first 16 hex chars of HMAC-SHA256(eventId:expiresAt, QR_SECRET)
//
// A new code is generated every `windowSeconds` seconds (default 30).
// The backend refuses any code whose expiresAt is in the past or whose HMAC
// does not match, preventing proxied / screenshot attendance.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Compute 16-char HMAC hex for the given payload.
 */
function _hmac16(payload) {
  return crypto
    .createHmac('sha256', QR_SECRET)
    .update(payload)
    .digest('hex')
    .slice(0, 16);
}

/**
 * Generate a fresh timed event QR code.
 * @param {number|string} eventId
 * @param {number} [windowSeconds]   validity window (default 30 s)
 * @returns {{ qrData, qrCode, expiresAt, windowSeconds }}
 */
const generateTimedEventQR = async (eventId, windowSeconds = DEFAULT_WINDOW) => {
  const expiresAt = Date.now() + windowSeconds * 1000;
  const payload   = `${eventId}:${expiresAt}`;
  const hmac      = _hmac16(payload);
  const qrData    = `EVENT:${eventId}:${expiresAt}:${hmac}`;

  const qrCode = await QRCode.toDataURL(qrData, {
    errorCorrectionLevel: 'H',
    margin: 2,
    width: 400,
  });

  return { qrData, qrCode, expiresAt, windowSeconds };
};

/**
 * Validate a timed event QR code string.
 *
 * Returns: { valid: true, eventId }  on success
 * Throws:  { status, message }       on failure
 */
const validateTimedQR = (qrData) => {
  // Must match "EVENT:{id}:{expiresAt}:{hmac}"
  const parts = (qrData || '').trim().split(':');
  if (parts.length !== 4 || parts[0] !== 'EVENT') {
    throw { status: 400, message: 'Invalid timed QR format' };
  }

  const [, eventIdStr, expiresAtStr, hmac] = parts;
  const eventId   = parseInt(eventIdStr, 10);
  const expiresAt = parseInt(expiresAtStr, 10);

  if (isNaN(eventId) || isNaN(expiresAt)) {
    throw { status: 400, message: 'QR contains non-numeric data' };
  }

  // 1 — Check expiry
  if (Date.now() > expiresAt) {
    throw { status: 410, message: 'QR code has expired — please scan the current code displayed at the venue.' };
  }

  // 2 — Check HMAC signature
  const expected = _hmac16(`${eventId}:${expiresAt}`);
  if (hmac !== expected) {
    throw { status: 403, message: 'QR code signature is invalid' };
  }

  return { valid: true, eventId };
};

module.exports = {
  generateRegistrationQR,
  generateEventQR,
  generateTimedEventQR,
  validateTimedQR,
};
