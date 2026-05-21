const { verifyToken } = require("../utils/jwt");

const authenticate = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  // SSE connections can't send custom headers — accept token via query param as fallback
  const rawToken = (authHeader && authHeader.startsWith("Bearer "))
    ? authHeader.split(" ")[1]
    : req.query?.token;

  if (!rawToken) {
    return res
      .status(401)
      .json({ message: "Access denied. No token provided." });
  }

  const token = rawToken;

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

module.exports = authenticate;
