const bcrypt = require('bcrypt');
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD.replace(/"/g, ''),
  database: process.env.DB_NAME,
  port: 5432,
});

async function createAdmin() {
  const hash = await bcrypt.hash('password123', 12);
  console.log('Hash:', hash);
  
  const result = await pool.query(
    `INSERT INTO users (name, email, password, role) 
     VALUES ($1, $2, $3, $4) 
     ON CONFLICT (email) DO UPDATE SET password = $3 
     RETURNING *`,
    ['Admin User', 'admin@crm.com', hash, 'admin']
  );
  
  console.log('User created:', result.rows[0]);
  process.exit(0);
}

createAdmin().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
