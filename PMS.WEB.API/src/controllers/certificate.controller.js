const certService = require('../services/certificate.service');
const sse         = require('../utils/sse');

const wrap = (fn) => async (req, res, next) => {
  try { await fn(req, res, next); }
  catch (err) { res.status(err.status || 500).json({ success: false, message: err.message }); }
};

// Admin: list all certificates
exports.getAll = wrap(async (req, res) => {
  const result = await certService.getAll(req.query);
  res.json({ success: true, ...result });
});

// Admin: issue certificate
exports.issueCertificate = wrap(async (req, res) => {
  const result = await certService.issueCertificate(req.body, req.user.id);
  res.status(201).json({ success: true, message: 'Certificate issued', ...result });
  // Push live notification to the member
  sse.pushToUser(req.body.user_id, { type: 'reload' });
});

// Admin: revoke
exports.revokeCertificate = wrap(async (req, res) => {
  await certService.revokeCertificate(+req.params.id, req.user.id);
  res.json({ success: true, message: 'Certificate revoked' });
});

// Admin: delete
exports.deleteCertificate = wrap(async (req, res) => {
  await certService.deleteCertificate(+req.params.id, req.user.id);
  res.json({ success: true, message: 'Certificate deleted' });
});

// Member: own certs
exports.getMyCertificates = wrap(async (req, res) => {
  const data = await certService.getMyCertificates(req.user.id);
  res.json({ success: true, data });
});

// Public: verify by certificate_no
exports.verifyCertificate = wrap(async (req, res) => {
  const data = await certService.verifyCertificateByCertNo(req.params.certNo);
  res.json({ success: true, data });
});

// ── PIN Security ──────────────────────────────────────────────────────────────

// Public: get masked certificate preview (before PIN entry)
exports.getCertPreview = wrap(async (req, res) => {
  const data = await certService.getCertPreview(req.params.certNo);
  res.json({ success: true, data });
});

// Public: submit PIN → receive session token
exports.verifyPin = wrap(async (req, res) => {
  const { pin } = req.body;
  const ip        = req.ip || req.headers['x-forwarded-for'] || null;
  const userAgent = req.headers['user-agent'] || null;
  const result = await certService.verifyPin(req.params.certNo, pin, ip, userAgent);
  res.json({ success: true, ...result });
});

// Public: get full certificate after valid session token
exports.getFullCertificate = wrap(async (req, res) => {
  const { token } = req.query;
  const ip        = req.ip || req.headers['x-forwarded-for'] || null;
  const userAgent = req.headers['user-agent'] || null;
  const data = await certService.getFullCertificate(req.params.certNo, token, ip, userAgent);
  res.json({ success: true, data });
});

// Public: authorize download (token-gated)
exports.authorizeDownload = wrap(async (req, res) => {
  const { token } = req.query;
  const ip        = req.ip || req.headers['x-forwarded-for'] || null;
  const userAgent = req.headers['user-agent'] || null;
  const data = await certService.authorizeDownload(req.params.certNo, token, ip, userAgent);
  res.json({ success: true, data });
});

// Admin: regenerate PIN for a certificate
exports.regeneratePin = wrap(async (req, res) => {
  const result = await certService.regeneratePinForCert(+req.params.id, req.user.id);
  res.json({ success: true, ...result });
});
