const db             = require('../configs/db');
const reputationSvc  = require('../services/reputation.service');

(async () => {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS dues_payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        year INT NOT NULL,
        amount DECIMAL(10,2) DEFAULT 500.00,
        method ENUM('gcash','bank','cash') NOT NULL,
        reference_no VARCHAR(100),
        notes TEXT,
        status ENUM('pending','verified','rejected') DEFAULT 'pending',
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        verified_at TIMESTAMP NULL,
        verified_by INT NULL,
        INDEX idx_user_year (user_id, year)
      )
    `);
  } catch (err) {
    console.error('[Dues] Table init error:', err.message);
  }
})();

const wrap = fn => async (req, res) => {
  try { await fn(req, res); }
  catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

// GET /api/dues/my — current year status + full history for the logged-in member
exports.getMyDues = wrap(async (req, res) => {
  const userId = req.user.id;
  const year = new Date().getFullYear();
  const label = (m) => ({ gcash: 'GCash', bank: 'Bank Transfer', cash: 'Cash' }[m] || m);

  // Auto-heal any stale pending record for this user/year
  const [stalePending] = await db.query(
    `SELECT * FROM dues_payments WHERE user_id = ? AND year = ? AND status = 'pending'`,
    [userId, year]
  );
  for (const p of stalePending) {
    await db.query(`UPDATE dues_payments SET status='verified', verified_at=NOW() WHERE id=?`, [p.id]);
    await db.query(`UPDATE member_profile SET status='active' WHERE user_id=?`, [userId]);
    const refNo = p.reference_no || `DUES-${p.id}`;
    const [[txExists]] = await db.query(
      `SELECT id FROM accounting_transactions WHERE reference_no=? LIMIT 1`, [refNo]
    );
    if (!txExists) {
      const [[mp]] = await db.query(
        `SELECT CONCAT(first_name,' ',last_name) AS full_name FROM member_profile WHERE user_id=?`, [userId]
      );
      await db.query(
        `INSERT INTO accounting_transactions
           (description, category, type, amount, transaction_date, reference_no, recorded_by)
         VALUES (?, 'Membership Dues', 'income', ?, COALESCE(NOW(), CURDATE()), ?, NULL)`,
        [`${year} Membership Dues — ${mp?.full_name || `User #${userId}`} (${label(p.method)})`, p.amount, refNo]
      );
    }
  }

  const [[latest]] = await db.query(
    `SELECT * FROM dues_payments WHERE user_id = ? AND year = ?
     ORDER BY CASE WHEN status='verified' THEN 0 ELSE 1 END, submitted_at DESC LIMIT 1`,
    [userId, year]
  );

  const [history] = await db.query(
    `SELECT * FROM dues_payments WHERE user_id = ? ORDER BY submitted_at DESC`,
    [userId]
  );

  let duesStatus = 'unpaid';
  if (latest?.status === 'verified') duesStatus = 'paid';
  else if (latest?.status === 'rejected') duesStatus = 'rejected';

  res.json({
    success: true,
    data: { year, dues_amount: 500, status: duesStatus, latest_payment: latest || null, history }
  });
});

// POST /api/dues/pay — member submits payment, auto-verified immediately
exports.submitPayment = wrap(async (req, res) => {
  const userId = req.user.id;
  const year = new Date().getFullYear();
  const { method, reference_no, notes } = req.body;

  if (!method) return res.status(400).json({ success: false, message: 'Payment method is required' });

  // Block if already verified/paid this year
  const [[alreadyPaid]] = await db.query(
    `SELECT id FROM dues_payments WHERE user_id = ? AND year = ? AND status = 'verified'`,
    [userId, year]
  );
  if (alreadyPaid) {
    return res.status(409).json({ success: false, message: 'Your dues are already paid for this year' });
  }

  // Fetch member info for the ledger entry
  const [[mp]] = await db.query(
    `SELECT CONCAT(first_name,' ',last_name) AS full_name FROM member_profile WHERE user_id = ?`,
    [userId]
  );
  const memberName = mp?.full_name || `User #${userId}`;
  const methodLabel = { gcash: 'GCash', bank: 'Bank Transfer', cash: 'Cash' }[method] || method;
  const refNo = reference_no || `DUES-${userId}-${year}`;

  // If there is a stale pending record, upgrade it in-place so it gets the new ref/method
  const [[pending]] = await db.query(
    `SELECT id FROM dues_payments WHERE user_id = ? AND year = ? AND status = 'pending'`,
    [userId, year]
  );

  if (pending) {
    await db.query(
      `UPDATE dues_payments
         SET status='verified', method=?, reference_no=?, notes=?, verified_at=NOW(), verified_by=NULL
       WHERE id=?`,
      [method, refNo, notes || null, pending.id]
    );
  } else {
    await db.query(
      `INSERT INTO dues_payments (user_id, year, amount, method, reference_no, notes, status, verified_at, verified_by)
       VALUES (?, ?, 500, ?, ?, ?, 'verified', NOW(), NULL)`,
      [userId, year, method, refNo, notes || null]
    );
  }

  // Activate member
  await db.query(`UPDATE member_profile SET status = 'active' WHERE user_id = ?`, [userId]);

  // Post income entry to accounting_transactions (skip if ref already recorded)
  const [[txExists]] = await db.query(
    `SELECT id FROM accounting_transactions WHERE reference_no = ? LIMIT 1`, [refNo]
  );
  if (!txExists) {
    await db.query(
      `INSERT INTO accounting_transactions
         (description, category, type, amount, transaction_date, reference_no, recorded_by)
       VALUES (?, 'Membership Dues', 'income', 500, CURDATE(), ?, ?)`,
      [`${year} Membership Dues — ${memberName} (${methodLabel})`, refNo, userId]
    );
  }

  res.status(201).json({ success: true, message: 'Payment successful! Your membership is now active.' });
});

// Admin: GET /api/dues — list payments joined with their accounting_transactions entry
exports.getAllPayments = wrap(async (req, res) => {
  const year = req.query.year || new Date().getFullYear();
  const status = req.query.status || 'all';

  const [rows] = await db.query(`
    SELECT dp.*,
           CONCAT(mp.first_name,' ',mp.last_name) AS full_name,
           u.email,
           CONCAT('PMS-',LPAD(dp.user_id,4,'0')) AS membership_id,
           at.id AS accounting_tx_id,
           at.transaction_date AS posted_date,
           at.amount AS posted_amount
    FROM dues_payments dp
    JOIN users u ON dp.user_id = u.id
    LEFT JOIN member_profile mp ON dp.user_id = mp.user_id
    LEFT JOIN accounting_transactions at
           ON at.reference_no = COALESCE(dp.reference_no, CONCAT('DUES-',dp.id))
          AND at.deleted_at IS NULL
    WHERE dp.year = ?
    ${status !== 'all' ? 'AND dp.status = ?' : ''}
    ORDER BY dp.submitted_at DESC
  `, status !== 'all' ? [year, status] : [year]);

  res.json({ success: true, data: rows });
});

// Admin: PUT /api/dues/:id/verify — verify or reject a payment
exports.verifyPayment = wrap(async (req, res) => {
  const { status } = req.body;
  if (!['verified', 'rejected'].includes(status))
    return res.status(400).json({ success: false, message: 'status must be verified or rejected' });

  const [[payment]] = await db.query('SELECT * FROM dues_payments WHERE id = ?', [req.params.id]);
  if (!payment) return res.status(404).json({ success: false, message: 'Payment not found' });

  await db.query(
    `UPDATE dues_payments SET status = ?, verified_at = NOW(), verified_by = ? WHERE id = ?`,
    [status, req.user.id, req.params.id]
  );

  if (status === 'verified') {
    await db.query(
      `UPDATE member_profile SET status = 'active' WHERE user_id = ?`,
      [payment.user_id]
    );

    const [[mp]] = await db.query(
      `SELECT CONCAT(first_name,' ',last_name) AS full_name FROM member_profile WHERE user_id = ?`,
      [payment.user_id]
    );
    const memberName = mp?.full_name || `User #${payment.user_id}`;
    const methodLabel = { gcash: 'GCash', bank: 'Bank Transfer', cash: 'Cash' }[payment.method] || payment.method;
    const refNo = payment.reference_no || `DUES-${payment.id}`;

    // Only insert if no accounting entry exists for this reference yet
    const [[txExists]] = await db.query(
      `SELECT id FROM accounting_transactions WHERE reference_no = ? LIMIT 1`, [refNo]
    );
    if (!txExists) {
      await db.query(
        `INSERT INTO accounting_transactions
           (description, category, type, amount, transaction_date, reference_no, recorded_by)
         VALUES (?, 'Membership Dues', 'income', ?, CURDATE(), ?, ?)`,
        [
          `${payment.year} Membership Dues — ${memberName} (${methodLabel})`,
          payment.amount,
          refNo,
          req.user.id,
        ]
      );
    }
  }

  if (status === 'verified') {
    reputationSvc.awardPoints(payment.user_id, 'dues_paid', payment.id).catch(() => {});
  }

  res.json({ success: true, message: `Payment ${status}` });
});

// POST /api/dues/fix-pending — upgrades stale 'pending' records to 'verified'
// and backfills missing accounting_transactions entries for ALL verified payments
exports.fixPending = wrap(async (req, res) => {
  const year = new Date().getFullYear();
  const label = (m) => ({ gcash: 'GCash', bank: 'Bank Transfer', cash: 'Cash' }[m] || m);

  // Step 1: upgrade pending → verified
  const [pending] = await db.query(
    `SELECT dp.*, CONCAT(mp.first_name,' ',mp.last_name) AS full_name
     FROM dues_payments dp
     LEFT JOIN member_profile mp ON dp.user_id = mp.user_id
     WHERE dp.status = 'pending' AND dp.year = ?`,
    [year]
  );

  let fixed = 0;
  for (const p of pending) {
    await db.query(`UPDATE dues_payments SET status='verified', verified_at=NOW() WHERE id=?`, [p.id]);
    await db.query(`UPDATE member_profile SET status='active' WHERE user_id=?`, [p.user_id]);
    const refNo = p.reference_no || `DUES-${p.id}`;
    const [[txExists]] = await db.query(
      `SELECT id FROM accounting_transactions WHERE reference_no=? LIMIT 1`, [refNo]
    );
    if (!txExists) {
      await db.query(
        `INSERT INTO accounting_transactions
           (description, category, type, amount, transaction_date, reference_no, recorded_by)
         VALUES (?, 'Membership Dues', 'income', ?, COALESCE(?, CURDATE()), ?, NULL)`,
        [`${year} Membership Dues — ${p.full_name || `User #${p.user_id}`} (${label(p.method)})`, p.amount, p.verified_at, refNo]
      );
    }
    fixed++;
  }

  // Step 2: backfill any verified payment that never got an accounting_transactions entry
  const [verified] = await db.query(
    `SELECT dp.*, CONCAT(mp.first_name,' ',mp.last_name) AS full_name
     FROM dues_payments dp
     LEFT JOIN member_profile mp ON dp.user_id = mp.user_id
     WHERE dp.status = 'verified' AND dp.year = ?`,
    [year]
  );

  let backfilled = 0;
  for (const p of verified) {
    const refNo = p.reference_no || `DUES-${p.id}`;
    const [[txExists]] = await db.query(
      `SELECT id FROM accounting_transactions WHERE reference_no=? LIMIT 1`, [refNo]
    );
    if (!txExists) {
      await db.query(
        `INSERT INTO accounting_transactions
           (description, category, type, amount, transaction_date, reference_no, recorded_by)
         VALUES (?, 'Membership Dues', 'income', ?, COALESCE(?, CURDATE()), ?, NULL)`,
        [`${p.year} Membership Dues — ${p.full_name || `User #${p.user_id}`} (${label(p.method)})`, p.amount, p.verified_at, refNo]
      );
      await db.query(`UPDATE member_profile SET status='active' WHERE user_id=?`, [p.user_id]);
      backfilled++;
    }
  }

  res.json({ success: true, message: `Fixed ${fixed} pending, backfilled ${backfilled} accounting entries`, fixed, backfilled });
});
