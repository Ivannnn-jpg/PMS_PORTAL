const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ── Optional security packages ──
let helmet, rateLimit;
try { helmet = require("helmet"); } catch (_) {}
try { rateLimit = require("express-rate-limit"); } catch (_) {}

if (helmet) app.use(helmet());

if (rateLimit) {
  const baseLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
  });

  app.use("/api/", baseLimiter);
}


// ── CORS ─────────────────────────
const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:4200")
  .split(",")
  .map(o => o.trim());

app.use(
  cors({
    origin: function (origin, cb) {
      // Allow requests with no origin (mobile apps, curl, Postman)
      if (!origin) return cb(null, true);
      // Allow explicitly listed origins
      if (allowedOrigins.includes(origin)) return cb(null, true);
      // Allow any device on the local network (192.168.x.x, 10.x.x.x, 172.16-31.x.x)
      if (/^http:\/\/(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(origin)) {
        return cb(null, true);
      }
      cb(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// ── Body parsers ──
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use("/uploads", express.static(require("path").join(__dirname, "uploads")));

// ── Routes ──
const authRoutes = require("./src/routes/auth.routes");
const memberRoutes = require("./src/routes/member.routes");
const cpdRoutes = require("./src/routes/cpd.routes");
const eventRoutes = require("./src/routes/event.routes");
const documentRoutes = require("./src/routes/document.routes");
const certificateRoutes = require("./src/routes/certificate.routes");
const auditRoutes = require("./src/routes/audit.routes");
const dashboardRoutes = require("./src/routes/dashboard.routes");
const announcementRoutes = require("./src/routes/announcement.routes");
const missionRoutes = require("./src/routes/mission.routes");
const electionRoutes = require("./src/routes/election.routes");
const accountingRoutes = require("./src/routes/accounting.routes");
const notificationRoutes = require("./src/routes/notification.routes");
const digitalIdRoutes = require("./src/routes/digital-id.routes");
const uploadRoutes = require("./src/routes/upload.routes");
const surveyRoutes = require("./src/routes/survey.routes");
const duesRoutes        = require("./src/routes/dues.routes");
const reputationRoutes  = require("./src/routes/reputation.routes");

// Auth limiter (optional)
if (rateLimit) {
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15,
  });

  app.use("/api/auth", authLimiter);
}

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/cpd", cpdRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/audit", auditRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/missions", missionRoutes);
app.use("/api/elections", electionRoutes);
app.use("/api/accounting", accountingRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/digital-id", digitalIdRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/surveys", surveyRoutes);
app.use("/api/dues",       duesRoutes);
app.use("/api/reputation", reputationRoutes);

// ── 404 handler ──
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ── Error handler ──
app.use((err, _req, res, _next) => {
  console.error("[API Error]", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

// ── Start background jobs ──
const { startEmailJobs } = require('./src/jobs/emailReminders');
startEmailJobs();

module.exports = app;