const db = require('../configs/db');

// Auto-create tables on startup
(async () => {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS surveys (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        type VARCHAR(50) DEFAULT 'General Survey',
        due_date DATE,
        duration_minutes INT DEFAULT 5,
        status ENUM('draft','active','closed') DEFAULT 'draft',
        created_by INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    await db.query(`
      CREATE TABLE IF NOT EXISTS survey_questions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        survey_id INT NOT NULL,
        question_text TEXT NOT NULL,
        question_type VARCHAR(30) DEFAULT 'text',
        options_json JSON,
        rating_max INT DEFAULT 5,
        sort_order INT DEFAULT 0,
        required TINYINT(1) DEFAULT 1,
        FOREIGN KEY (survey_id) REFERENCES surveys(id) ON DELETE CASCADE
      )
    `);
    await db.query(`
      CREATE TABLE IF NOT EXISTS survey_responses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        survey_id INT NOT NULL,
        user_id INT NOT NULL,
        answers_json JSON NOT NULL,
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY uk_survey_user (survey_id, user_id),
        FOREIGN KEY (survey_id) REFERENCES surveys(id) ON DELETE CASCADE
      )
    `);
  } catch (err) {
    console.error('[Survey] Table init error:', err.message);
  }
})();

const wrap = fn => async (req, res) => {
  try { await fn(req, res); }
  catch (err) { res.status(err.status || 500).json({ success: false, message: err.message }); }
};

// ── Admin: list all surveys ──────────────────────────────────────────────────
exports.getAll = wrap(async (req, res) => {
  const [rows] = await db.query(`
    SELECT s.*,
      (SELECT COUNT(*) FROM survey_questions q WHERE q.survey_id = s.id) AS questions_count,
      (SELECT COUNT(*) FROM survey_responses r WHERE r.survey_id = s.id) AS responses
    FROM surveys s ORDER BY s.created_at DESC
  `);
  res.json({ success: true, data: rows });
});

// ── Admin: create survey with questions ─────────────────────────────────────
exports.create = wrap(async (req, res) => {
  const { title, description, type, due_date, duration_minutes, questions = [] } = req.body;
  if (!title) return res.status(400).json({ success: false, message: 'title is required' });

  const [result] = await db.query(
    `INSERT INTO surveys (title, description, type, due_date, duration_minutes, status, created_by)
     VALUES (?, ?, ?, ?, ?, 'draft', ?)`,
    [title, description || null, type || 'General Survey', due_date || null, duration_minutes || 5, req.user.id]
  );
  const surveyId = result.insertId;

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    await db.query(
      `INSERT INTO survey_questions (survey_id, question_text, question_type, options_json, rating_max, sort_order, required)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [surveyId, q.text, q.type || 'text',
       q.options ? JSON.stringify(q.options) : null,
       q.ratingMax || 5, i, q.required !== false ? 1 : 0]
    );
  }

  res.status(201).json({ success: true, id: surveyId, message: 'Survey created' });
});

// ── Admin: get survey detail with questions ──────────────────────────────────
exports.getById = wrap(async (req, res) => {
  const [[survey]] = await db.query('SELECT * FROM surveys WHERE id = ?', [req.params.id]);
  if (!survey) return res.status(404).json({ success: false, message: 'Survey not found' });

  const [questions] = await db.query(
    'SELECT * FROM survey_questions WHERE survey_id = ? ORDER BY sort_order',
    [req.params.id]
  );
  const [responses] = await db.query(
    'SELECT COUNT(*) AS count FROM survey_responses WHERE survey_id = ?',
    [req.params.id]
  );

  res.json({
    success: true,
    data: {
      ...survey,
      questions: questions.map(q => ({
        ...q,
        options: q.options_json ? JSON.parse(q.options_json) : null
      })),
      responses: responses[0].count
    }
  });
});

// ── Admin: update status ─────────────────────────────────────────────────────
exports.setStatus = wrap(async (req, res) => {
  const { status } = req.body;
  if (!['draft', 'active', 'closed'].includes(status))
    return res.status(400).json({ success: false, message: 'status must be draft, active, or closed' });

  const [r] = await db.query('UPDATE surveys SET status = ? WHERE id = ?', [status, req.params.id]);
  if (!r.affectedRows) return res.status(404).json({ success: false, message: 'Survey not found' });
  res.json({ success: true, message: `Survey ${status}` });
});

// ── Admin: delete survey ─────────────────────────────────────────────────────
exports.deleteSurvey = wrap(async (req, res) => {
  const [r] = await db.query('DELETE FROM surveys WHERE id = ?', [req.params.id]);
  if (!r.affectedRows) return res.status(404).json({ success: false, message: 'Survey not found' });
  res.json({ success: true, message: 'Survey deleted' });
});

// ── Admin: get responses for a survey ────────────────────────────────────────
exports.getResponses = wrap(async (req, res) => {
  const [rows] = await db.query(`
    SELECT sr.id, sr.answers_json, sr.submitted_at,
           CONCAT(mp.first_name,' ',mp.last_name) AS full_name, u.email
    FROM survey_responses sr
    JOIN users u ON sr.user_id = u.id
    LEFT JOIN member_profile mp ON sr.user_id = mp.user_id
    WHERE sr.survey_id = ? ORDER BY sr.submitted_at DESC
  `, [req.params.id]);

  res.json({
    success: true,
    data: rows.map(r => ({ ...r, answers: JSON.parse(r.answers_json) }))
  });
});

// ── Member: available surveys (active, not yet responded) ────────────────────
exports.getAvailable = wrap(async (req, res) => {
  const userId = req.user.id;
  const [rows] = await db.query(`
    SELECT s.*,
      (SELECT COUNT(*) FROM survey_questions q WHERE q.survey_id = s.id) AS questions_count
    FROM surveys s
    WHERE s.status = 'active'
      AND s.id NOT IN (SELECT survey_id FROM survey_responses WHERE user_id = ?)
    ORDER BY s.due_date ASC, s.created_at DESC
  `, [userId]);
  res.json({ success: true, data: rows });
});

// ── Member: completed surveys ────────────────────────────────────────────────
exports.getCompleted = wrap(async (req, res) => {
  const userId = req.user.id;
  const [rows] = await db.query(`
    SELECT s.id, s.title, s.type, sr.submitted_at
    FROM survey_responses sr
    JOIN surveys s ON sr.survey_id = s.id
    WHERE sr.user_id = ?
    ORDER BY sr.submitted_at DESC
  `, [userId]);
  res.json({ success: true, data: rows });
});

// ── Member: get survey with questions (for taking) ───────────────────────────
exports.getMemberSurvey = wrap(async (req, res) => {
  const userId = req.user.id;
  const [[survey]] = await db.query(
    'SELECT * FROM surveys WHERE id = ? AND status = ?',
    [req.params.id, 'active']
  );
  if (!survey) return res.status(404).json({ success: false, message: 'Survey not found or not active' });

  const [[alreadyDone]] = await db.query(
    'SELECT id FROM survey_responses WHERE survey_id = ? AND user_id = ?',
    [req.params.id, userId]
  );
  if (alreadyDone) return res.status(409).json({ success: false, message: 'You have already completed this survey' });

  const [questions] = await db.query(
    'SELECT * FROM survey_questions WHERE survey_id = ? ORDER BY sort_order',
    [req.params.id]
  );

  res.json({
    success: true,
    data: {
      ...survey,
      questions: questions.map(q => ({
        ...q,
        options: q.options_json ? JSON.parse(q.options_json) : null
      }))
    }
  });
});

// ── Member: submit response ──────────────────────────────────────────────────
exports.submitResponse = wrap(async (req, res) => {
  const userId = req.user.id;
  const surveyId = req.params.id;
  const { answers } = req.body;

  if (!answers || !Array.isArray(answers))
    return res.status(400).json({ success: false, message: 'answers array is required' });

  const [[survey]] = await db.query('SELECT id FROM surveys WHERE id = ? AND status = ?', [surveyId, 'active']);
  if (!survey) return res.status(404).json({ success: false, message: 'Survey not found or not active' });

  try {
    await db.query(
      `INSERT INTO survey_responses (survey_id, user_id, answers_json) VALUES (?, ?, ?)`,
      [surveyId, userId, JSON.stringify(answers)]
    );
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ success: false, message: 'You have already submitted this survey' });
    throw err;
  }

  res.json({ success: true, message: 'Survey submitted successfully' });
});
