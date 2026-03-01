const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 5432,
  max: 10
});

module.exports = {
  query: async (text, params) => {
    const result = await pool.query(text, params);
    return [result.rows, result];
  }
};
