const memberService = require("../services/member.service");
const crypto = require('crypto');
const QRCode = require('qrcode');
const db = require('../configs/db');

const getMyProfile = async (req, res) => {
  try {
    const profile = await memberService.getMyProfile(req.user.id);
    res.json({ success: true, data: profile });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

const updateMyProfile = async (req, res) => {
  try {
    const profile = await memberService.updateMyProfile(req.user.id, req.body);
    res.json({ success: true, data: profile });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

const getAllMembers = async (req, res) => {
  try {
    const { search = "", status = "all", page = 1, limit = 50 } = req.query;
    const result = await memberService.getAllMembers({
      search,
      status,
      page: +page,
      limit: +limit,
    });
    res.json({ success: true, ...result });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

const getMemberById = async (req, res) => {
  try {
    const member = await memberService.getMemberById(req.params.id);
    res.json({ success: true, data: member });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

const generateQr = async (req, res) => {
  try {
    const profile = await memberService.generateAndSaveQr(req.user.id);
    res.json({ success: true, data: profile });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

const getMyQr = async (req, res) => {
  try {
    const qr = await memberService.getMyQr(req.user.id);
    res.json({ success: true, data: qr });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

// ── Innovation 2: Digital Membership QR ─────────────────────────

/**
 * GET /api/members/profile/membership-qr
 * Generates a cryptographically signed membership QR for the logged-in member.
 * QR format: PMS:{userId}:{prcNumber}:{hmac12}
 */
const getMembershipQr = async (req, res) => {
  try {
    const profile = await memberService.getMyProfile(req.user.id);
    const userId = req.user.id;
    const prc = profile?.prc_number || 'NOPRC';
    const secret = process.env.JWT_SECRET || 'pms-secret-2024';
    const payload = `PMS:${userId}:${prc}`;
    const hmac = crypto.createHmac('sha256', secret).update(payload).digest('hex').slice(0, 12);
    const qrData = `${payload}:${hmac}`;

    const qrCode = await QRCode.toDataURL(qrData, {
      width: 280, margin: 2,
      color: { dark: '#14362D', light: '#FFFFFF' },
    });

    res.json({ success: true, data: { qrData, qrCode } });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

const verifyMembershipQr = async (req, res) => {
  try {
    const { qrData } = req.body;
    if (!qrData) throw { status: 400, message: 'qrData is required' };

    let userId = null;
    let isSigned = false;

    // ── Format 1: Signed QR (PMS:userId:prc:hmac) ─────────────────
    if (qrData.startsWith('PMS:')) {
      const parts = qrData.split(':');
      if (parts.length < 4) throw { status: 400, message: 'Invalid signed QR format' };
      const [, uid, prc, providedHmac] = parts;
      userId = parseInt(uid, 10);
      const secret = process.env.JWT_SECRET || 'pms-secret-2024';
      const payload = `PMS:${userId}:${prc}`;
      const expectedHmac = crypto.createHmac('sha256', secret).update(payload).digest('hex').slice(0, 12);
      if (providedHmac !== expectedHmac) {
        throw { status: 401, message: 'QR signature invalid — possible tampering detected' };
      }
      isSigned = true;
    }
    // ── Format 2: Legacy membership QR (PMS-MEMBER:userId) ─────────
    else if (qrData.startsWith('PMS-MEMBER:')) {
      const parts = qrData.split(':');
      if (parts.length < 2) throw { status: 400, message: 'Invalid legacy QR format' };
      userId = parseInt(parts[1], 10);
      isSigned = false;
    }
    // ── Format 3: Raw format "userId-fullName-licenseNumber" ───────
    else {
      const match = qrData.match(/^(\d+)-([^-]+)-(.+)$/);
      if (!match) {
        throw { status: 400, message: 'Not a valid PMS membership QR' };
      }
      userId = parseInt(match[1], 10);
      const qrFullName = match[2];
      const qrLicense = match[3];
      isSigned = false;

      // Optional: verify that name and license match the DB record
      const [userCheck] = await db.query(
        `SELECT mp.first_name, mp.middle_name, mp.last_name, mp.license_number
         FROM member_profile mp WHERE mp.user_id = ?`,
        [userId]
      );
      if (userCheck.length === 0) throw { status: 404, message: 'Member not found' };
      const dbFullName = [userCheck[0].first_name, userCheck[0].middle_name, userCheck[0].last_name]
                         .filter(Boolean).join(' ').trim();
      if (dbFullName !== qrFullName || userCheck[0].license_number !== qrLicense) {
        throw { status: 400, message: 'QR data does not match member record' };
      }
    }

    // ── Fetch full member profile with CPD ────────────────────────
    const [rows] = await db.query(`
      SELECT
        u.id, u.email, u.is_active,
        CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS full_name,
        mp.license_number AS prc_number,
        mp.specialty,
        mp.status AS membership_status,
        mp.created_at AS membership_since,
        mp.photo_url,
        COALESCE(cr.total_units, 0) AS cpd_units_earned
      FROM users u
      LEFT JOIN member_profile mp ON mp.user_id = u.id
      LEFT JOIN cpd_records cr ON cr.user_id = u.id
      WHERE u.id = ?
    `, [userId]);

    if (!rows.length) throw { status: 404, message: 'Member not found' };
    const member = rows[0];

    // ── Use the same cpd_requirements table as the member CPD Tracking page ──
    const currentYear = new Date().getFullYear();
    const [[reqRow]] = await db.query(
      'SELECT required_units FROM cpd_requirements WHERE year = ? LIMIT 1',
      [currentYear]
    );
    const REQUIRED = reqRow?.required_units ?? 45; // fallback only if table has no entry

    const earned     = Number(member.cpd_units_earned);
    const compliance = REQUIRED > 0 ? Math.min(100, Math.round((earned / REQUIRED) * 100)) : 0;

    // ── Persist scan log ──────────────────────────────────────────────────────
    try {
      await db.query(
        `INSERT INTO member_scan_logs
           (scanned_user_id, scanned_by, is_signed, cpd_earned, cpd_required, compliance_pct)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [member.id, req.user.id, isSigned ? 1 : 0, earned, REQUIRED, compliance]
      );
    } catch (logErr) {
      // Non-fatal — don't let a logging failure break the scan result
      console.warn('[ScanLog] Failed to persist scan:', logErr.message);
    }

    res.json({
      success: true,
      verified: isSigned,
      member: {
        id: member.id,
        full_name: member.full_name?.trim() || member.email,
        email: member.email,
        prc_number: member.prc_number,
        specialty: member.specialty,
        membership_type: 'Regular',
        membership_status: member.membership_status,
        membership_since: member.membership_since,
        expiry_date: null,
        photo_url: member.photo_url,
        chapter: 'N/A',
        is_active: member.is_active === 1,
      },
      cpd: { earned, required: REQUIRED, compliance },
    });
  } catch (err) {
    res.status(err.status || 500).json({ success: false, message: err.message });
  }
};

// ── Admin CRUD ───────────────────────────────────────────────────
const adminCreateMember = async (req, res) => {
  try {
    const member = await memberService.adminCreateMember(req.body, req.user.id);
    res.status(201).json({
      success: true,
      message: "Member created successfully",
      data: member,
    });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

const adminUpdateMember = async (req, res) => {
  try {
    const member = await memberService.adminUpdateMember(
      req.params.userId,
      req.body,
      req.user.id,
    );
    res.json({
      success: true,
      message: "Member updated successfully",
      data: member,
    });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

const adminDeleteMember = async (req, res) => {
  try {
    await memberService.adminDeleteMember(+req.params.userId, req.user.id);
    res.json({ success: true, message: "Member deactivated successfully" });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

const uploadAvatar = async (req, res) => {
  try {
    if (!req.file)
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    const photoUrl = `/uploads/avatars/${req.file.filename}`;
    const profile = await memberService.uploadMyAvatar(req.user.id, photoUrl);
    res.json({ success: true, data: profile });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

const removeAvatar = async (req, res) => {
  try {
    const profile = await memberService.removeMyAvatar(req.user.id);
    res.json({ success: true, data: profile });
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ success: false, message: err.message });
  }
};

// ── Admin: scan history ───────────────────────────────────────────────────────
const getScanLogs = async (req, res) => {
  try {
    const page   = Math.max(1, parseInt(req.query.page  || '1',  10));
    const limit  = Math.max(1, parseInt(req.query.limit || '20', 10));
    const offset = (page - 1) * limit;
    const search = req.query.search || '';

    const whereClause = search
      ? `WHERE (CONCAT(mp.first_name,' ',mp.last_name) LIKE ? OR u.email LIKE ?)`
      : '';
    const params = search
      ? [`%${search}%`, `%${search}%`, limit, offset]
      : [limit, offset];

    const [rows] = await db.query(
      `SELECT
         sl.id, sl.scanned_at, sl.is_signed,
         sl.cpd_earned, sl.cpd_required, sl.compliance_pct,
         u.email,
         CONCAT(COALESCE(mp.first_name,''), ' ', COALESCE(mp.last_name,'')) AS full_name,
         mp.specialty, mp.status AS membership_status, mp.photo_url,
         mp.license_number AS prc_number,
         CONCAT(COALESCE(ab.first_name,''), ' ', COALESCE(ab.last_name,'')) AS scanned_by_name
       FROM member_scan_logs sl
       JOIN users u    ON u.id  = sl.scanned_user_id
       JOIN users adm  ON adm.id = sl.scanned_by
       LEFT JOIN member_profile mp ON mp.user_id = sl.scanned_user_id
       LEFT JOIN member_profile ab ON ab.user_id = sl.scanned_by
       ${whereClause}
       ORDER BY sl.scanned_at DESC
       LIMIT ? OFFSET ?`,
      params
    );

    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total FROM member_scan_logs sl
       JOIN users u ON u.id = sl.scanned_user_id
       LEFT JOIN member_profile mp ON mp.user_id = sl.scanned_user_id
       ${whereClause}`,
      search ? [`%${search}%`, `%${search}%`] : []
    );

    res.json({
      success: true,
      data: rows,
      total,
      page,
      pages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getMyProfile,
  updateMyProfile,
  getAllMembers,
  getMemberById,
  adminCreateMember,
  adminUpdateMember,
  adminDeleteMember,
  uploadAvatar,
  removeAvatar,
  generateQr,
  getMyQr,
  getMembershipQr,
  verifyMembershipQr,
  getScanLogs,
};
