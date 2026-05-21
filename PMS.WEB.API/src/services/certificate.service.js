const bcrypt  = require('bcrypt');
const crypto  = require('crypto');
const db      = require('../configs/db');

const certRepo  = require('../repositories/certificate.repository');
const auditRepo = require('../repositories/audit.repository');
const userRepo  = require('../repositories/user.repository');
const { sendCertificateNotification } = require('../utils/mailer');

// ── Constants ──────────────────────────────────────────────────────────────────
const PIN_BCRYPT_ROUNDS = 12;
const MAX_PIN_ATTEMPTS  = 5;
const LOCKOUT_MINUTES   = 15;
const SESSION_MINUTES   = 15;

/**
 * Derive a 4-digit PIN from a PRC license number.
 * Strips all non-digit characters, then takes the last 4 digits.
 * Falls back to '0000' if no digits are present.
 */
function derivePinFromLicense(licenseNumber) {
  if (!licenseNumber) return null;
  const digits = String(licenseNumber).replace(/\D/g, '');
  if (digits.length === 0) return null;
  return digits.slice(-4).padStart(4, '0');
}

const issueCertificate = async (data, adminId) => {
  const result = await certRepo.issueCertificate({ ...data, issued_by: adminId });
  await auditRepo.log(adminId, `Issued certificate "${data.title}" for user ID: ${data.user_id}`);

  // Auto-generate and hash PIN from member's PRC license — non-blocking
  try {
    const user = await userRepo.getById(data.user_id);

    // Fetch PRC license from member_profile
    const [[profileRow]] = await db.query(
      'SELECT license_number FROM member_profile WHERE user_id = ?',
      [data.user_id]
    );
    const rawPin = derivePinFromLicense(profileRow?.license_number);

    if (rawPin) {
      const pinHash = await bcrypt.hash(rawPin, PIN_BCRYPT_ROUNDS);
      await certRepo.setPinHash(result.id, pinHash);
      console.log(`[CertPIN] PIN set for certificate ${result.id} (derived from PRC license)`);
    } else {
      console.warn(`[CertPIN] No PRC license for user ${data.user_id} — PIN not set`);
    }

    if (user?.email) {
      const memberName = [user.first_name, user.last_name].filter(Boolean).join(' ') || user.email;
      await sendCertificateNotification(user.email, memberName, data.title, result.certificate_no);
      console.log(`[Mailer] Certificate notification sent to ${user.email}`);
    }
  } catch (err) {
    console.warn('[CertIssue] Post-issue error:', err.message);
  }

  return result;
};

const getAll = async (query) => certRepo.findAll(query);

const getMyCertificates = async (userId) => certRepo.findCertificatesByUser(userId);

const verifyCertificate = async (id) => {
  const cert = await certRepo.findCertificateById(id);
  if (!cert) throw { status: 404, message: 'Certificate not found or invalid' };
  return cert;
};

const verifyCertificateByCertNo = async (certNo) => {
  const cert = await certRepo.findCertificateByCertNo(certNo);
  if (!cert) throw { status: 404, message: 'Certificate not found or invalid' };
  return cert;
};

const revokeCertificate = async (id, adminId) => {
  const ok = await certRepo.revokeCertificate(id);
  if (!ok) throw { status: 404, message: 'Certificate not found or already revoked' };
  await auditRepo.log(adminId, `Revoked certificate ID: ${id}`);
};

const deleteCertificate = async (id, adminId) => {
  const ok = await certRepo.deleteCertificate(id);
  if (!ok) throw { status: 404, message: 'Certificate not found' };
  await auditRepo.log(adminId, `Deleted certificate ID: ${id}`);
};

// ── PIN: limited public preview (before PIN entry) ───────────────────────────
const getCertPreview = async (certNo) => {
  const cert = await certRepo.findCertificateByCertNo(certNo);
  if (!cert) throw { status: 404, message: 'Certificate not found' };

  const name = cert.member_name || '';
  const nameParts = name.trim().split(' ');
  // Mask: show first name initial + partial last name "J. ****"
  const maskedName = nameParts.length >= 2
    ? `${nameParts[0][0]}. ${'*'.repeat(nameParts[nameParts.length - 1].length)}`
    : `${name[0] || '*'}${'*'.repeat(Math.max(0, name.length - 1))}`;

  const certNoLen = cert.certificate_no.length;
  const maskedCertNo = cert.certificate_no.slice(0, Math.ceil(certNoLen / 2))
    + '*'.repeat(Math.floor(certNoLen / 2));

  // Event attendance certs (resolved from event_registrations) don't have PIN data
  const isEventCert = certNo.startsWith('PMS-') && !isNaN(Number(certNo.split('-')[2]));
  let pinData = null;
  if (!isEventCert) {
    pinData = await certRepo.getPinData(cert.id);
  }

  const isLocked = pinData?.locked_until && new Date(pinData.locked_until) > new Date();
  const lockedUntil = isLocked ? pinData.locked_until : null;

  return {
    id: cert.id,
    certificate_no: cert.certificate_no,
    title: cert.title,
    type: cert.type,
    issue_date: cert.issue_date,
    status: cert.status,
    masked_name: maskedName,
    masked_cert_no: maskedCertNo,
    has_pin: !!pinData?.pin_hash,
    is_locked: !!isLocked,
    locked_until: lockedUntil,
    // For event certs, expose extra fields for a richer preview
    venue: cert.venue ?? null,
    check_in_time: cert.check_in_time ?? null,
    check_out_time: cert.check_out_time ?? null,
    cpd_units: cert.cpd_units ?? null,
  };
};

// ── PIN: validate and issue session token ─────────────────────────────────────
const verifyPin = async (certNo, pin, ip, userAgent) => {
  const cert = await certRepo.findCertificateByCertNo(certNo);
  if (!cert) throw { status: 404, message: 'Certificate not found' };
  const id = cert.id;
  if (cert.status !== 'active') throw { status: 403, message: 'Certificate is not active' };

  // Event attendance certs don't use PIN — they're publicly viewable
  const isEventCert = certNo.startsWith('PMS-');
  if (isEventCert) throw { status: 400, message: 'This certificate does not require a PIN.' };

  const pinData = await certRepo.getPinData(id);
  if (!pinData?.pin_hash) throw { status: 403, message: 'PIN not configured for this certificate' };

  // Check lockout
  if (pinData.locked_until && new Date(pinData.locked_until) > new Date()) {
    await certRepo.auditLog(id, 'pin_fail', ip, userAgent);
    const remaining = Math.ceil((new Date(pinData.locked_until) - new Date()) / 60000);
    throw { status: 429, message: `Certificate locked. Try again in ${remaining} minute(s).` };
  }

  // Validate PIN (constant-time via bcrypt)
  const isValid = await bcrypt.compare(String(pin).trim(), pinData.pin_hash);

  if (!isValid) {
    await certRepo.incrementPinAttempts(id);
    const updated = await certRepo.getPinData(id);
    const attempts = updated.pin_attempts;

    if (attempts >= MAX_PIN_ATTEMPTS) {
      const lockUntil = new Date(Date.now() + LOCKOUT_MINUTES * 60 * 1000);
      await certRepo.lockCertificate(id, lockUntil.toISOString().slice(0, 19).replace('T', ' '));
      await certRepo.auditLog(id, 'lockout', ip, userAgent);
      throw { status: 429, message: `Too many failed attempts. Certificate locked for ${LOCKOUT_MINUTES} minutes.` };
    }

    await certRepo.auditLog(id, 'pin_fail', ip, userAgent);
    const remaining = MAX_PIN_ATTEMPTS - attempts;
    throw { status: 401, message: `Incorrect PIN. ${remaining} attempt(s) remaining.`, attemptsLeft: remaining };
  }

  // PIN correct — issue session token
  await certRepo.resetPinAttempts(id);
  await certRepo.auditLog(id, 'pin_success', ip, userAgent);

  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_MINUTES * 60 * 1000)
    .toISOString().slice(0, 19).replace('T', ' ');
  await certRepo.createVerifySession(id, token, expiresAt, ip);

  return { token, expires_in: SESSION_MINUTES * 60 };
};

// ── PIN: get full certificate after valid session token ───────────────────────
const getFullCertificate = async (certNo, token, ip, userAgent) => {
  const cert = await certRepo.findCertificateByCertNo(certNo);
  if (!cert) throw { status: 404, message: 'Certificate not found' };
  const id = cert.id;

  const session = await certRepo.validateVerifySession(id, token);
  if (!session) throw { status: 401, message: 'Invalid or expired session. Please verify PIN again.' };

  await certRepo.auditLog(id, 'view', ip, userAgent);
  return cert;
};

// ── PIN: validate session before download ────────────────────────────────────
const authorizeDownload = async (certNo, token, ip, userAgent) => {
  const cert = await certRepo.findCertificateByCertNo(certNo);
  if (!cert) throw { status: 404, message: 'Certificate not found' };
  const id = cert.id;

  const session = await certRepo.validateVerifySession(id, token);
  if (!session) throw { status: 401, message: 'Invalid or expired session. Please verify PIN again.' };

  await certRepo.auditLog(id, 'download', ip, userAgent);
  return cert;
};

// ── Admin: regenerate PIN for a certificate (e.g. member lost/changed PRC) ───
const regeneratePinForCert = async (certId, adminId) => {
  const cert = await certRepo.findCertificateById(certId);
  if (!cert) throw { status: 404, message: 'Certificate not found' };

  const [[profileRow]] = await db.query(
    'SELECT license_number FROM member_profile WHERE user_id = ?',
    [cert.user_id]
  );
  const rawPin = derivePinFromLicense(profileRow?.license_number);
  if (!rawPin) throw { status: 400, message: 'Member has no PRC license number on file' };

  const pinHash = await bcrypt.hash(rawPin, PIN_BCRYPT_ROUNDS);
  await certRepo.setPinHash(certId, pinHash);
  await auditRepo.log(adminId, `Regenerated PIN for certificate ID: ${certId}`);
  return { message: 'PIN regenerated successfully' };
};

module.exports = {
  issueCertificate,
  getAll,
  getMyCertificates,
  verifyCertificate,
  verifyCertificateByCertNo,
  revokeCertificate,
  deleteCertificate,
  // PIN security
  getCertPreview,
  verifyPin,
  getFullCertificate,
  authorizeDownload,
  regeneratePinForCert,
};
