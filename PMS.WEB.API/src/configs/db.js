const mysql = require("mysql2");
require("dotenv").config();

const pool = mysql.createPool({
  host:     process.env.DB_HOST     || "localhost",
  port:     parseInt(process.env.DB_PORT || "3306"),
  user:     process.env.DB_USER     || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME,

  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,

  // Prevent ETIMEDOUT on idle connections
  enableKeepAlive:       true,
  keepAliveInitialDelay: 0,

  // Fail fast instead of hanging
  connectTimeout: 10000,
});

const db = pool.promise();

// Verify the connection is reachable at startup
db.query("SELECT 1")
  .then(() => console.log(`[DB] Connected to '${process.env.DB_NAME}' on ${process.env.DB_HOST}:${process.env.DB_PORT || 3306}`))
  .catch((err) => {
    console.error(`[DB] Cannot reach database — ${err.code}: ${err.message}`);
    console.error("[DB] Check that MySQL is running and DB_HOST/DB_PORT/DB_USER/DB_PASSWORD in .env are correct.");
    process.exit(1);
  });

module.exports = db;
