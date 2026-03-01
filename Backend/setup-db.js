const { Pool } = require('pg');
const bcrypt = require('bcrypt');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD.replace(/"/g, ''),
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 5432,
});

async function setupDatabase() {
  try {
    console.log('Creating users table...');
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) CHECK (role IN ('admin', 'manager', 'staff')) NOT NULL,
        status VARCHAR(20) CHECK (status IN ('active', 'inactive')) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    console.log('Users table created!');
    
    // Hash password: password123
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    console.log('Inserting test users...');
    
    // Insert admin
    await pool.query(`
      INSERT INTO users (name, email, password, role, status) 
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (email) DO UPDATE SET password = $3
    `, ['Admin User', 'admin@crm.com', hashedPassword, 'admin', 'active']);
    
    // Insert staff
    await pool.query(`
      INSERT INTO users (name, email, password, role, status) 
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (email) DO NOTHING
    `, ['Staff User', 'staff@crm.com', hashedPassword, 'staff', 'active']);
    
    console.log('✅ Database setup complete!');
    console.log('\nLogin credentials:');
    console.log('Admin - Email: admin@crm.com, Password: password123');
    console.log('Staff - Email: staff@crm.com, Password: password123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

setupDatabase();
