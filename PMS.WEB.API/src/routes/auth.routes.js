const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const validate = require("../middlewares/validate.middleware");

// REGISTER
router.post(
  "/register",
  validate(["email", "password", "first_name", "last_name"]),
  authController.register
);

// LOGIN
router.post(
  "/login",
  validate(["email", "password"]),
  authController.login
);

// REFRESH TOKEN
router.post(
  "/refresh",
  validate(["refreshToken"]),
  authController.refresh
);

// LOGOUT
router.post("/logout", authController.logout);

// FORGOT / RESET PASSWORD (public)
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password",  authController.resetPassword);

// OTP EMAIL VERIFICATION (public)
// Angular's verify-code component POSTs to /auth/verify-code with { email, code }
router.post("/verify-code",          authController.verifyEmail);
router.post("/resend-verification",  authController.resendVerification);

// CHANGE PASSWORD (authenticated)
const authenticate = require("../middlewares/auth.middleware");
router.post("/change-password", authenticate, authController.changePassword);

module.exports = router;