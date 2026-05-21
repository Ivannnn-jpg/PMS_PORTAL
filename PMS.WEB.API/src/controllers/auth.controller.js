const authService = require("../services/auth.service");

const wrap = (fn) => async (req, res, next) => {
  try {
    await fn(req, res, next);
  } catch (err) {
    next(err);
  }
};

exports.register = wrap(async (req, res) => {
  const result = await authService.register(req.body);
  res.status(201).json({ success: true, ...result });
});

exports.login = wrap(async (req, res) => {
  const result = await authService.login(req.body);
  res.json({ success: true, ...result });
});

exports.refresh = wrap(async (req, res) => {
  const result = await authService.refresh(req.body.refreshToken);
  res.json({ success: true, ...result });
});

exports.logout = wrap(async (req, res) => {
  await authService.logout(req.body.refreshToken);
  res.json({ success: true, message: "Logged out successfully" });
});

exports.forgotPassword = wrap(async (req, res) => {
  const { email } = req.body;
  if (!email)
    return res.status(400).json({ success: false, message: "email is required" });
  const result = await authService.forgotPassword(email);
  res.json({ success: true, ...result });
});

exports.resetPassword = wrap(async (req, res) => {
  const { token, newPassword } = req.body;
  const result = await authService.resetPassword(token, newPassword);
  res.json({ success: true, ...result });
});

exports.changePassword = wrap(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res
      .status(400)
      .json({ success: false, message: "currentPassword and newPassword are required" });
  }
  await authService.changePassword(req.user.id, currentPassword, newPassword);
  res.json({ success: true, message: "Password updated successfully" });
});

// POST /auth/verify-code  ← what the Angular component calls
// Body: { email, code }
exports.verifyEmail = wrap(async (req, res) => {
  const { email, code } = req.body;
  if (!email || !code) {
    return res
      .status(400)
      .json({ success: false, message: "email and code are required" });
  }
  const result = await authService.verifyEmail(email, code);
  res.json({ success: true, ...result });
});

exports.resendVerification = wrap(async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: "email is required" });
  }
  const result = await authService.resendVerification(email);
  res.json({ success: true, ...result });
});