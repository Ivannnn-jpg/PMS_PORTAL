const jwt    = require('jsonwebtoken');
const crypto = require('crypto');

exports.generateToken = (user) =>
  jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRY || '15m' }
  );

exports.generateRefreshToken = () => crypto.randomBytes(64).toString('hex');

exports.verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);
