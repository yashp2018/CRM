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

async function createAllUsers() {
  const hash = await bcrypt.hash('password123', 12);
  
  const users = [
    ['Admin User', 'admin@crm.com', 'admin'],
    ['Manager User', 'manager@crm.com', 'manager'],
    ['Staff User', 'staff@crm.com', 'staff']
  ];
  
  for (const [name, email, role] of users) {
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role, status) 
       VALUES ($1, $2, $3, $4, $5) 
       ON CONFLICT (email) DO UPDATE SET password = $3 
       RETURNING email, role`,
      [name, email, hash, role, 'active']
    );
    console.log('✅ Created:', result.rows[0]);
  }
  
  console.log('\n🎉 All users created! Password: password123');
  process.exit(0);
}

createAllUsers().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
