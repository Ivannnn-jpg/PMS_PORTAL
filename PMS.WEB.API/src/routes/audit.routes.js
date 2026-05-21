const express = require("express");
const router = express.Router();
const certController = require("../controllers/certificate.controller");
const authenticate  = require("../middlewares/auth.middleware");
const { requireRole } = require("../middlewares/role.middleware");

// Public — QR code verification (no auth)
router.get("/verify/:id", certController.verifyCertificate);

// Doctor: own certs
router.get("/my", authenticate, certController.getMyCertificates);

// Admin: issue cert
router.post(
  "/issue",
  authenticate,
  requireRole("admin"),
  certController.issueCertificate,
);

module.exports = router;
