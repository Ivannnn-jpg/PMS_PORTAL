const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/certificate.controller');
const authenticate      = require('../middlewares/auth.middleware');
const { requireRole }   = require('../middlewares/role.middleware');

// ── Public ────────────────────────────────────────────────────────
router.get('/verify/:certNo',             ctrl.verifyCertificate);
router.get('/verify/:certNo/preview',     ctrl.getCertPreview);
router.post('/verify/:certNo/pin',        ctrl.verifyPin);
router.get('/verify/:certNo/full',        ctrl.getFullCertificate);
router.get('/verify/:certNo/download',    ctrl.authorizeDownload);

// ── Member ────────────────────────────────────────────────────────
router.get('/my', authenticate, ctrl.getMyCertificates);

// ── Admin ─────────────────────────────────────────────────────────
router.get('/',          authenticate, requireRole('admin'), ctrl.getAll);
router.post('/issue',    authenticate, requireRole('admin'), ctrl.issueCertificate);
router.patch('/:id/revoke',          authenticate, requireRole('admin'), ctrl.revokeCertificate);
router.post('/:id/regenerate-pin',   authenticate, requireRole('admin'), ctrl.regeneratePin);
router.delete('/:id',   authenticate, requireRole('admin'), ctrl.deleteCertificate);

module.exports = router;
