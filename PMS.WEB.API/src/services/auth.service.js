const bcrypt = require("bcrypt");
const crypto = require("crypto");
const userRepo = require("../repositories/user.repository");
const memberProfileRepo = require("../repositories/member.repository");
const refreshTokenRepo = require("../repositories/refreshToken.repository");
const auditRepo = require("../repositories/audit.repository");
const { generateToken, generateRefreshToken } = require("../utils/jwt");
const registerDto = require("../dtos/auth/register.dto");
const loginDto = require("../dtos/auth/login.dto");
const { sendPasswordReset, sendVerificationEmail } = require("../utils/mailer");

const REFRESH_DAYS = parseInt(process.env.JWT_REFRESH_EXPIRY) || 7;
const OTP_EXPIRY_MINUTES = 10; // OTP valid for 10 minutes

// ---------- Helpers ----------
function buildTokenPair(user) {
  const token = generateToken(user);
  const refreshToken = generateRefreshToken();
  return { token, refreshToken };
}

async function storeRefreshToken(userId, refreshToken) {
  const expiresAt = new Date(Date.now() + REFRESH_DAYS * 24 * 60 * 60 * 1000);
  await refreshTokenRepo.create(userId, refreshToken, expiresAt);
}

/** Generates a random 6-digit OTP string */
function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

// ---------- Register ----------
exports.register = async (body) => {
  const data = registerDto(body);
  const existing = await userRepo.findByEmail(data.email);
  if (existing) {
    throw { status: 409, message: "Email already registered" };
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);
  const user = await userRepo.createUser({
    email: data.email,
    password_hash: hashedPassword,
    role_id: 2,
  });

  await memberProfileRepo.createProfile(user.id, {
    first_name: data.first_name,
    middle_name: data.middle_name || null,
    last_name: data.last_name,
    address: data.address || null,
    phone_number: data.phone_number || null,
    license_number: data.license_number || null,
  });

  await auditRepo.log(user.id, `Member self-registered: ${data.email}`);

  // Generate a 6-digit OTP and store it (reusing verification_token columns)
  const otp = generateOtp();
  const otpExpires = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
  await userRepo.setVerificationToken(user.id, otp, otpExpires);

  const fullName = [data.first_name, data.last_name].filter(Boolean).join(" ");

  try {
    await sendVerificationEmail(data.email, otp, fullName);
    console.log(`[Mailer] OTP email sent to ${data.email}`);
  } catch (mailErr) {
    console.warn("[Mailer] Could not send OTP email:", mailErr.message);
  }

  const isDev = process.env.NODE_ENV !== "production";
  return {
    message:
      "Registration successful. A 6-digit verification code has been sent to your email.",
    ...(isDev ? { dev_otp: otp } : {}),
  };
};

// ---------- Login ----------
exports.login = async (body) => {
  const data = loginDto(body);

  const user = await userRepo.findByEmail(data.email);
  if (!user) {
    throw { status: 401, message: "Invalid email or password" };
  }

  const isMatch = await bcrypt.compare(data.password, user.password_hash);
  if (!isMatch) {
    throw { status: 401, message: "Invalid email or password" };
  }

  // Block login for members who have not yet verified their email.
  // Admins (role_id !== 2) bypass this check.
  if (user.role_id === 2 && !user.email_verified) {
    throw {
      status: 403,
      message:
        "Please verify your email before logging in. Check your inbox for the 6-digit code.",
    };
  }

  const role = user.role_id === 2 ? "member" : "admin";
  const userObj = { id: user.id, email: user.email, role };
  const { token, refreshToken } = buildTokenPair(userObj);

  await refreshTokenRepo.revokeAllForUser(user.id);
  await storeRefreshToken(user.id, refreshToken);

  return {
    message: "Login successful",
    token,
    refreshToken,
    user: userObj,
  };
};

// ---------- Refresh ----------
exports.refresh = async (oldRefreshToken) => {
  if (!oldRefreshToken) {
    throw { status: 401, message: "Refresh token required" };
  }

  const stored = await refreshTokenRepo.findValidToken(oldRefreshToken);
  if (!stored) {
    throw { status: 401, message: "Invalid or expired refresh token" };
  }

  const user = await userRepo.findById(stored.user_id);
  if (!user) {
    throw { status: 401, message: "User not found" };
  }

  const role = user.role_id === 2 ? "member" : "admin";
  const userObj = { id: user.id, email: user.email, role };
  const newAccessToken = generateToken(userObj);
  const newRefreshToken = generateRefreshToken();

  await refreshTokenRepo.deleteToken(oldRefreshToken);
  await storeRefreshToken(user.id, newRefreshToken);

  return {
    message: "Token refreshed",
    token: newAccessToken,
    refreshToken: newRefreshToken,
  };
};

// ---------- Logout ----------
exports.logout = async (refreshToken) => {
  if (refreshToken) {
    await refreshTokenRepo.deleteToken(refreshToken);
  }
  return { message: "Logged out successfully" };
};

// ---------- Forgot Password ----------
exports.forgotPassword = async (email) => {
  const user = await userRepo.findByEmail(email);
  // Always return success to avoid email enumeration
  if (!user) return { message: "If that email exists, a reset link has been sent." };

  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
  await userRepo.setResetToken(user.id, token, expiresAt);

  const baseUrl = process.env.FRONTEND_URL || "http://localhost:4200";

  try {
    await sendPasswordReset(user.email, token, baseUrl);
    console.log(`[Mailer] Password reset email sent to ${user.email}`);
  } catch (mailErr) {
    console.warn("[Mailer] Could not send reset email:", mailErr.message);
  }

  const isDev = process.env.NODE_ENV !== "production";
  return {
    message: "If that email exists, a reset link has been sent.",
    ...(isDev ? { dev_token: token, dev_email: user.email } : {}),
  };
};

// ---------- Reset Password ----------
exports.resetPassword = async (token, newPassword) => {
  if (!token || !newPassword)
    throw { status: 400, message: "token and newPassword are required" };
  if (newPassword.length < 8)
    throw { status: 400, message: "Password must be at least 8 characters" };

  const user = await userRepo.findByResetToken(token);
  if (!user) throw { status: 400, message: "Reset token is invalid or has expired." };

  const hashedPassword = await bcrypt.hash(newPassword, 12);
  await userRepo.updatePassword(user.id, hashedPassword);
  await userRepo.clearResetToken(user.id);
  await refreshTokenRepo.revokeAllForUser(user.id);
  return { message: "Password reset successfully. Please log in with your new password." };
};

// ---------- Verify Email (OTP) ----------
// Called with { email, code } from the Angular verify-code component
exports.verifyEmail = async (email, code) => {
  if (!email || !code) {
    throw { status: 400, message: "email and code are required." };
  }

  // Look up the user by email and check the stored OTP
  const user = await userRepo.findByEmail(email);
  if (!user) {
    throw { status: 400, message: "Invalid verification code." };
  }

  if (user.email_verified) {
    return { message: "Your email is already verified. You can sign in." };
  }

  // Validate OTP against stored token + expiry
  const result = await userRepo.findByVerificationOtp(email, code);
  if (!result) {
    throw {
      status: 400,
      message:
        "The verification code is invalid or has expired. Please request a new one.",
    };
  }

  await userRepo.markEmailVerified(result.id);
  await auditRepo.log(result.id, `Email verified via OTP: ${result.email}`);

  return { message: "Email verified successfully. You can now sign in." };
};

// ---------- Resend Verification OTP ----------
exports.resendVerification = async (email) => {
  if (!email) throw { status: 400, message: "email is required." };

  const user = await userRepo.findByEmail(email);
  if (!user) {
    // Return success regardless to avoid email enumeration
    return {
      message: "If that email exists and is unverified, a new code has been sent.",
    };
  }

  if (user.email_verified) {
    return { message: "This email is already verified. Please sign in." };
  }

  // Generate a fresh 6-digit OTP
  const otp = generateOtp();
  const otpExpires = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
  await userRepo.setVerificationToken(user.id, otp, otpExpires);

  // Fetch the member's name for the email greeting
  const profile = await memberProfileRepo.findProfileByUserId(user.id).catch(() => null);
  const fullName = profile
    ? [profile.first_name, profile.last_name].filter(Boolean).join(" ")
    : "Doctor";

  try {
    await sendVerificationEmail(email, otp, fullName);
    console.log(`[Mailer] Resent OTP email to ${email}`);
  } catch (mailErr) {
    console.warn("[Mailer] Could not resend OTP email:", mailErr.message);
  }

  const isDev = process.env.NODE_ENV !== "production";
  return {
    message: "A new 6-digit code has been sent to your email.",
    ...(isDev ? { dev_otp: otp } : {}),
  };
};

// ---------- Change Password ----------
exports.changePassword = async (userId, currentPassword, newPassword) => {
  const user = await userRepo.findById(userId);
  if (!user) throw { status: 404, message: "User not found" };

  const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
  if (!isMatch) throw { status: 401, message: "Current password is incorrect" };

  if (newPassword.length < 8)
    throw { status: 400, message: "New password must be at least 8 characters" };

  const hashedPassword = await bcrypt.hash(newPassword, 12);
  await userRepo.updatePassword(userId, hashedPassword);
  await refreshTokenRepo.revokeAllForUser(userId);
  return { message: "Password updated successfully" };
};