/**
 * PMS Mailer — powered by Nodemailer + Gmail App Password.
 */
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

/**
 * Send a password-reset email.
 */
async function sendPasswordReset(to, token, baseUrl = 'http://localhost:4200') {
  const resetUrl = `${baseUrl}/auth/reset-password?token=${token}`;

  await transporter.sendMail({
    from: process.env.MAIL_FROM || `"PMS Portal" <${process.env.MAIL_USER}>`,
    to,
    subject: '🔐 Reset Your PMS Portal Password',
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Inter', Arial, sans-serif; background:#F4F7F6; margin:0; padding:0; }
    .wrap { max-width:560px; margin:40px auto; background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 4px 24px rgba(0,0,0,.08); }
    .header { background:linear-gradient(135deg,#14362D,#2E7D6B); padding:36px 40px; text-align:center; }
    .header h1 { color:#fff; margin:0; font-size:22px; font-weight:800; }
    .header p  { color:rgba(255,255,255,.75); margin:6px 0 0; font-size:13px; }
    .body { padding:36px 40px; }
    .body p { color:#4B5C55; font-size:14px; line-height:1.7; margin:0 0 16px; }
    .btn { display:inline-block; background:linear-gradient(135deg,#14362D,#2E7D6B); color:#fff !important;
           text-decoration:none; padding:14px 32px; border-radius:10px; font-weight:700; font-size:15px; margin:8px 0 20px; }
    .token-box { background:#F4F7F6; border:1px solid #E2E8E6; border-radius:10px; padding:14px 18px;
                 font-family:monospace; font-size:13px; color:#0F2018; word-break:break-all; margin:12px 0; }
    .footer { background:#F4F7F6; padding:20px 40px; text-align:center; font-size:12px; color:#7B9085; }
    .expire { color:#F59E0B; font-weight:700; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <h1>🏥 Pampanga Medical Society</h1>
      <p>Member Portal — Password Reset</p>
    </div>
    <div class="body">
      <p>Hi there,</p>
      <p>We received a request to reset your PMS Portal password. Click the button below to set a new password:</p>
      <div style="text-align:center;">
        <a href="${resetUrl}" class="btn">Reset My Password</a>
      </div>
      <p>Or copy and paste this link into your browser:</p>
      <div class="token-box">${resetUrl}</div>
      <p class="expire">⏰ This link expires in 1 hour.</p>
      <p>If you did not request a password reset, please ignore this email — your account is safe.</p>
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} Pampanga Medical Society · All rights reserved
    </div>
  </div>
</body>
</html>
    `,
  });
}

/**
 * Send a CPD certificate issuance notification.
 */
async function sendCertificateNotification(to, memberName, certTitle, certNo) {
  await transporter.sendMail({
    from: process.env.MAIL_FROM || `"PMS Portal" <${process.env.MAIL_USER}>`,
    to,
    subject: `🎓 Your Certificate Has Been Issued — ${certTitle}`,
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; background:#F4F7F6; margin:0; padding:0; }
    .wrap { max-width:560px; margin:40px auto; background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 4px 24px rgba(0,0,0,.08); }
    .header { background:linear-gradient(135deg,#14362D,#2E7D6B); padding:36px 40px; text-align:center; }
    .header h1 { color:#fff; margin:0; font-size:22px; font-weight:800; }
    .body { padding:36px 40px; }
    .body p { color:#4B5C55; font-size:14px; line-height:1.7; margin:0 0 16px; }
    .cert-box { background:#E8F5F0; border:1px solid #2E7D6B; border-radius:10px; padding:18px 22px; margin:16px 0; }
    .cert-box h3 { color:#14362D; margin:0 0 6px; font-size:16px; }
    .cert-box p  { color:#2E7D6B; margin:0; font-size:13px; font-weight:600; }
    .footer { background:#F4F7F6; padding:20px 40px; text-align:center; font-size:12px; color:#7B9085; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <h1>🏥 Pampanga Medical Society</h1>
    </div>
    <div class="body">
      <p>Dear <strong>${memberName}</strong>,</p>
      <p>Congratulations! A new certificate has been issued to you through the PMS Portal.</p>
      <div class="cert-box">
        <h3>${certTitle}</h3>
        <p>Certificate No: ${certNo}</p>
      </div>
      <p>Log in to your member portal to view, download, or share your certificate.</p>
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} Pampanga Medical Society
    </div>
  </div>
</body>
</html>
    `,
  });
}

/**
 * Send a 6-digit OTP verification email to a newly registered member.
 *
 * @param {string} to         - recipient email
 * @param {string} otp        - 6-digit OTP string
 * @param {string} fullName   - member's full name for personalisation
 */
async function sendVerificationEmail(to, otp, fullName = 'Doctor') {
  const year = new Date().getFullYear();

  await transporter.sendMail({
    from: process.env.MAIL_FROM || `"PMS Portal" <${process.env.MAIL_USER}>`,
    to,
    subject: '✅ Your Verification Code — Pampanga Medical Society Portal',
    html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:'Inter',Arial,sans-serif; background:#0D1F18; color:#E0F2EE; }
    .outer { padding:40px 16px; }
    .wrap {
      max-width:520px; margin:0 auto;
      background:linear-gradient(160deg,#0a1a14 0%,#0f2318 100%);
      border-radius:20px; overflow:hidden;
      border:1px solid rgba(46,125,107,.35);
      box-shadow:0 24px 60px rgba(0,0,0,.6);
    }

    /* Header */
    .header {
      background:linear-gradient(135deg,#0f2318 0%,#14362D 50%,#1a4a3a 100%);
      padding:32px 40px 24px;
      text-align:center;
      border-bottom:1px solid rgba(46,125,107,.3);
    }
    .header-icon {
      display:inline-flex; align-items:center; justify-content:center;
      width:60px; height:60px; border-radius:16px;
      background:rgba(46,125,107,.18); border:1px solid rgba(93,212,176,.3);
      font-size:28px; margin-bottom:14px;
    }
    .header h1 { color:#fff; font-size:19px; font-weight:800; letter-spacing:-.3px; margin-bottom:4px; }
    .header p  { color:rgba(255,255,255,.5); font-size:12px; }

    /* Body */
    .body { padding:32px 40px; }
    .greeting { font-size:15px; font-weight:600; color:#d1fae5; margin-bottom:12px; }
    .body p { font-size:13.5px; color:rgba(255,255,255,.6); line-height:1.75; margin-bottom:14px; }

    /* OTP Box */
    .otp-label {
      font-size:12px; color:rgba(255,255,255,.4);
      text-transform:uppercase; letter-spacing:.08em;
      margin-bottom:10px;
    }
    .otp-box {
      display:flex; justify-content:center; gap:10px;
      margin-bottom:20px;
    }
    .otp-digit {
      width:52px; height:62px;
      background:rgba(46,125,107,.12);
      border:1.5px solid rgba(46,125,107,.4);
      border-radius:12px;
      display:flex; align-items:center; justify-content:center;
      font-size:28px; font-weight:800; color:#6EE7C0;
      font-family:monospace;
    }

    /* Plain OTP fallback */
    .otp-plain {
      background:rgba(46,125,107,.08);
      border:1px solid rgba(46,125,107,.3);
      border-radius:12px;
      padding:18px 24px;
      text-align:center;
      font-size:36px;
      font-weight:900;
      letter-spacing:.35em;
      color:#6EE7C0;
      font-family:monospace;
      margin-bottom:20px;
    }

    /* Expire notice */
    .expire-notice {
      display:flex; align-items:center; gap:8px;
      background:rgba(245,158,11,.07); border:1px solid rgba(245,158,11,.2);
      border-radius:10px; padding:12px 16px;
      font-size:12.5px; color:#FCD34D; margin-bottom:18px;
    }

    /* Divider */
    .divider { border:none; border-top:1px solid rgba(46,125,107,.15); margin:20px 0; }

    /* Ignore notice */
    .ignore { font-size:12px; color:rgba(255,255,255,.25); line-height:1.6; }

    /* Footer */
    .footer {
      background:rgba(0,0,0,.25); border-top:1px solid rgba(46,125,107,.12);
      padding:18px 40px; text-align:center;
      font-size:11px; color:rgba(255,255,255,.2);
    }
  </style>
</head>
<body>
<div class="outer">
  <div class="wrap">

    <!-- Header -->
    <div class="header">
      <div class="header-icon">🏥</div>
      <h1>Pampanga Medical Society</h1>
      <p>Member Portal — Email Verification</p>
    </div>

    <!-- Body -->
    <div class="body">
      <p class="greeting">Hi, Dr. ${fullName}!</p>

      <p>
        Thank you for registering with the
        <strong style="color:#6EE7C0">PMS Member Portal</strong>.
        Use the 6-digit code below to verify your email address.
      </p>

      <!-- Digit boxes (visual) -->
      <p class="otp-label" style="text-align:center;">Your verification code</p>
      <div class="otp-box">
        ${otp.split('').map(d => `<div class="otp-digit">${d}</div>`).join('')}
      </div>

      <!-- Plain text fallback (for email clients that block flex) -->
      <!--[if mso]>
      <div class="otp-plain">${otp}</div>
      <![endif]-->

      <div class="expire-notice">
        ⏰&nbsp;<span>
          <strong>This code expires in 10 minutes.</strong>
          If it expires, you can request a new one from the verification page.
        </span>
      </div>

      <hr class="divider">

      <p class="ignore">
        If you did not create an account with the Pampanga Medical Society Portal,
        please ignore this email. No action is needed.
      </p>
    </div>

    <!-- Footer -->
    <div class="footer">
      &copy; ${year} Pampanga Medical Society &nbsp;·&nbsp; All rights reserved
    </div>

  </div>
</div>
</body>
</html>
    `,
  });
}

/* ─────────────────────────────────────────────────────────────────
   Innovation 1 — Email Notification System
   ───────────────────────────────────────────────────────────────── */

/**
 * Send a seminar/event reminder email 3 days before the event.
 */
async function sendSeminarReminder(to, memberName, eventTitle, eventDate, eventTime, eventLocation) {
  const dateStr = new Date(eventDate).toLocaleDateString('en-PH', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  await transporter.sendMail({
    from: process.env.MAIL_FROM || `"PMS Portal" <${process.env.MAIL_USER}>`,
    to,
    subject: `📅 Reminder: "${eventTitle}" is in 3 Days`,
    html: `
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<style>
  body{font-family:'Inter',Arial,sans-serif;background:#F4F7F6;margin:0;padding:0;}
  .wrap{max-width:560px;margin:40px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.08);}
  .header{background:linear-gradient(135deg,#14362D,#2E7D6B);padding:36px 40px;text-align:center;}
  .header h1{color:#fff;margin:0;font-size:22px;font-weight:800;}
  .header p{color:rgba(255,255,255,.75);margin:6px 0 0;font-size:13px;}
  .body{padding:36px 40px;}
  .body p{color:#4B5C55;font-size:14px;line-height:1.7;margin:0 0 16px;}
  .event-card{background:#E8F5F0;border:1px solid #2E7D6B;border-radius:12px;padding:22px 24px;margin:18px 0;}
  .event-card h2{color:#14362D;margin:0 0 12px;font-size:18px;}
  .event-row{display:flex;align-items:center;gap:10px;margin-bottom:8px;font-size:13px;color:#2E7D6B;}
  .event-row strong{color:#14362D;}
  .badge{display:inline-block;background:#14362D;color:#fff;font-size:11px;font-weight:700;padding:4px 12px;border-radius:20px;margin-bottom:14px;}
  .btn{display:inline-block;background:linear-gradient(135deg,#14362D,#2E7D6B);color:#fff!important;text-decoration:none;padding:13px 30px;border-radius:10px;font-weight:700;font-size:14px;margin:8px 0;}
  .footer{background:#F4F7F6;padding:20px 40px;text-align:center;font-size:12px;color:#7B9085;}
</style></head><body>
<div class="wrap">
  <div class="header">
    <h1>🏥 Pampanga Medical Society</h1>
    <p>Member Portal — Event Reminder</p>
  </div>
  <div class="body">
    <p>Dear <strong>Dr. ${memberName}</strong>,</p>
    <p>This is a friendly reminder that you are registered for an upcoming PMS event happening in <strong>3 days</strong>.</p>
    <div class="event-card">
      <span class="badge">📅 Upcoming Event</span>
      <h2>${eventTitle}</h2>
      <div class="event-row">📆 <span><strong>Date:</strong> ${dateStr}</span></div>
      ${eventTime ? `<div class="event-row">🕐 <span><strong>Time:</strong> ${eventTime}</span></div>` : ''}
      ${eventLocation ? `<div class="event-row">📍 <span><strong>Venue:</strong> ${eventLocation}</span></div>` : ''}
    </div>
    <p>Please make sure to bring your <strong>PMS Membership QR Code</strong> for attendance scanning. Log in to the portal to view your QR.</p>
    <div style="text-align:center;">
      <a href="${process.env.APP_URL || 'http://localhost:4200'}/member/events" class="btn">View Event Details</a>
    </div>
  </div>
  <div class="footer">&copy; ${new Date().getFullYear()} Pampanga Medical Society · All rights reserved</div>
</div></body></html>`,
  });
}

/**
 * Send a membership renewal/expiry reminder to unpaid members.
 */
async function sendMembershipExpiryReminder(to, memberName, year) {
  await transporter.sendMail({
    from: process.env.MAIL_FROM || `"PMS Portal" <${process.env.MAIL_USER}>`,
    to,
    subject: `⚠️ Action Required: Renew Your ${year} PMS Membership`,
    html: `
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<style>
  body{font-family:'Inter',Arial,sans-serif;background:#F4F7F6;margin:0;padding:0;}
  .wrap{max-width:560px;margin:40px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.08);}
  .header{background:linear-gradient(135deg,#14362D,#2E7D6B);padding:36px 40px;text-align:center;}
  .header h1{color:#fff;margin:0;font-size:22px;font-weight:800;}
  .body{padding:36px 40px;}
  .body p{color:#4B5C55;font-size:14px;line-height:1.7;margin:0 0 16px;}
  .alert-box{background:#FEF9C3;border:1px solid #F59E0B;border-radius:12px;padding:18px 22px;margin:18px 0;display:flex;gap:12px;align-items:flex-start;}
  .alert-box .icon{font-size:22px;flex-shrink:0;}
  .alert-box p{margin:0;font-size:13px;color:#92400E;line-height:1.6;}
  .dues-card{background:#E8F5F0;border:1px solid #2E7D6B;border-radius:12px;padding:18px 24px;margin:18px 0;text-align:center;}
  .dues-amount{font-size:36px;font-weight:900;color:#14362D;}
  .dues-label{font-size:13px;color:#2E7D6B;margin-top:4px;}
  .btn{display:inline-block;background:linear-gradient(135deg,#14362D,#2E7D6B);color:#fff!important;text-decoration:none;padding:13px 30px;border-radius:10px;font-weight:700;font-size:14px;margin:8px 0;}
  .footer{background:#F4F7F6;padding:20px 40px;text-align:center;font-size:12px;color:#7B9085;}
</style></head><body>
<div class="wrap">
  <div class="header">
    <h1>🏥 Pampanga Medical Society</h1>
    <p>Member Portal — Membership Renewal Notice</p>
  </div>
  <div class="body">
    <p>Dear <strong>Dr. ${memberName}</strong>,</p>
    <p>Our records show that your <strong>${year} PMS membership dues</strong> have not yet been paid. Your membership benefits may be affected if dues remain unpaid before year-end.</p>
    <div class="alert-box">
      <div class="icon">⚠️</div>
      <p><strong>Unpaid membership dues</strong> may restrict access to CPD activities, events, voting rights, and certificate issuance.</p>
    </div>
    <div class="dues-card">
      <div class="dues-amount">₱500.00</div>
      <div class="dues-label">${year} Annual Membership Dues</div>
    </div>
    <p>You can pay conveniently via <strong>GCash</strong>, <strong>Bank Transfer</strong>, or <strong>Cash at the PMS Secretariat</strong>.</p>
    <div style="text-align:center;">
      <a href="${process.env.APP_URL || 'http://localhost:4200'}/member/pay-dues" class="btn">Pay My Dues Now</a>
    </div>
    <p style="font-size:12px;color:#7B9085;margin-top:16px;">If you have already paid, please disregard this email. Contact the secretariat if you need assistance.</p>
  </div>
  <div class="footer">&copy; ${new Date().getFullYear()} Pampanga Medical Society · All rights reserved</div>
</div></body></html>`,
  });
}

/**
 * Send a CPD compliance warning to members below the required units.
 */
async function sendCpdComplianceReminder(to, memberName, currentUnits, requiredUnits, year) {
  const remaining = Math.max(0, requiredUnits - currentUnits);
  const pct = Math.min(100, Math.round((currentUnits / requiredUnits) * 100));
  await transporter.sendMail({
    from: process.env.MAIL_FROM || `"PMS Portal" <${process.env.MAIL_USER}>`,
    to,
    subject: `📋 CPD Compliance Update — ${currentUnits}/${requiredUnits} Units for ${year}`,
    html: `
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<style>
  body{font-family:'Inter',Arial,sans-serif;background:#F4F7F6;margin:0;padding:0;}
  .wrap{max-width:560px;margin:40px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.08);}
  .header{background:linear-gradient(135deg,#14362D,#2E7D6B);padding:36px 40px;text-align:center;}
  .header h1{color:#fff;margin:0;font-size:22px;font-weight:800;}
  .body{padding:36px 40px;}
  .body p{color:#4B5C55;font-size:14px;line-height:1.7;margin:0 0 16px;}
  .cpd-card{background:#E8F5F0;border:1px solid #2E7D6B;border-radius:12px;padding:22px 24px;margin:18px 0;}
  .cpd-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;}
  .cpd-label{font-size:13px;color:#4B5C55;}
  .cpd-val{font-size:20px;font-weight:800;color:#14362D;}
  .cpd-progress{background:#D1FAE5;border-radius:100px;height:12px;overflow:hidden;margin:10px 0;}
  .cpd-fill{height:100%;background:linear-gradient(90deg,#14362D,#2E7D6B);border-radius:100px;width:${pct}%;}
  .cpd-pct{font-size:12px;color:#2E7D6B;font-weight:600;text-align:right;}
  .warn-box{background:#FEF2F2;border:1px solid #FCA5A5;border-radius:12px;padding:14px 18px;margin:16px 0;font-size:13px;color:#991B1B;}
  .btn{display:inline-block;background:linear-gradient(135deg,#14362D,#2E7D6B);color:#fff!important;text-decoration:none;padding:13px 30px;border-radius:10px;font-weight:700;font-size:14px;margin:8px 0;}
  .footer{background:#F4F7F6;padding:20px 40px;text-align:center;font-size:12px;color:#7B9085;}
</style></head><body>
<div class="wrap">
  <div class="header">
    <h1>🏥 Pampanga Medical Society</h1>
    <p>Member Portal — CPD Compliance Reminder</p>
  </div>
  <div class="body">
    <p>Dear <strong>Dr. ${memberName}</strong>,</p>
    <p>This is a reminder about your <strong>${year} CPD (Continuing Professional Development)</strong> compliance status. You currently need <strong>${remaining} more units</strong> to meet the annual requirement.</p>
    <div class="cpd-card">
      <div class="cpd-row">
        <div class="cpd-label">Units Earned</div><div class="cpd-val">${currentUnits}</div>
      </div>
      <div class="cpd-row">
        <div class="cpd-label">Required Units</div><div class="cpd-val">${requiredUnits}</div>
      </div>
      <div class="cpd-progress"><div class="cpd-fill"></div></div>
      <div class="cpd-pct">${pct}% complete · ${remaining} units remaining</div>
    </div>
    ${remaining > 0 ? `<div class="warn-box">⚠️ You need <strong>${remaining} more CPD unit${remaining !== 1 ? 's' : ''}</strong> before year-end to maintain your compliance standing.</div>` : '<p style="color:#16A34A;font-weight:700;">✅ You are on track with your CPD requirements!</p>'}
    <p>Register for upcoming PMS seminars and events to earn CPD units. Check the member portal for available activities.</p>
    <div style="text-align:center;">
      <a href="${process.env.APP_URL || 'http://localhost:4200'}/member/events" class="btn">View CPD Activities</a>
    </div>
  </div>
  <div class="footer">&copy; ${new Date().getFullYear()} Pampanga Medical Society · All rights reserved</div>
</div></body></html>`,
  });
}

module.exports = {
  sendPasswordReset,
  sendCertificateNotification,
  sendVerificationEmail,
  sendSeminarReminder,
  sendMembershipExpiryReminder,
  sendCpdComplianceReminder,
};