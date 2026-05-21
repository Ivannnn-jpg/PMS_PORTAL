const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const router = express.Router();
const memberController = require('../controllers/member.controller');
const authenticate = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

// ── Multer: avatar upload ────────────────────────────────────────
const avatarDir = path.join(__dirname, '../../uploads/avatars');
if (!fs.existsSync(avatarDir)) fs.mkdirSync(avatarDir, { recursive: true });

const avatarStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, avatarDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || '.jpg';
    cb(null, `user_${req.user.id}_${Date.now()}${ext}`);
  },
});

const avatarUpload = multer({
  storage: avatarStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed'));
  },
});

// ── Doctor: own profile ──────────────────────────────────────────
router.get('/profile', authenticate, memberController.getMyProfile);
router.put('/profile', authenticate, memberController.updateMyProfile);
router.post('/profile/avatar', authenticate, avatarUpload.single('avatar'), memberController.uploadAvatar);
router.delete('/profile/avatar', authenticate, memberController.removeAvatar);
router.post('/profile/qr', authenticate, memberController.generateQr);
router.get('/profile/qr', authenticate, memberController.getMyQr);

// Innovation 2: Signed membership QR (member fetches own) & admin verification
router.get('/profile/membership-qr', authenticate, memberController.getMembershipQr);
router.post('/verify-qr', authenticate, requireRole('admin'), memberController.verifyMembershipQr);

// Admin: scan history log
router.get('/scan-logs', authenticate, requireRole('admin'), memberController.getScanLogs);

// ── Admin: manage members ────────────────────────────────────────
router.get('/', authenticate, requireRole('admin'), memberController.getAllMembers);
router.get('/:id', authenticate, requireRole('admin'), memberController.getMemberById);
router.post('/', authenticate, requireRole('admin'), memberController.adminCreateMember);
router.put('/:userId', authenticate, requireRole('admin'), memberController.adminUpdateMember);
router.delete('/:userId', authenticate, requireRole('admin'), memberController.adminDeleteMember);

module.exports = router;