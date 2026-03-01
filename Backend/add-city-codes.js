const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD.replace(/"/g, ''),
  database: process.env.DB_NAME,
  port: 5432,
});

async function addCityCodes() {
  try {
    // Add city_code column if not exists
    await pool.query(`
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS city_code VARCHAR(10)
    `);
    
    console.log('✅ Added city_code column to users table');
    
    // Update staff user with a test city code
    await pool.query(`
      UPDATE users 
      SET city_code = $1 
      WHERE email = $2
    `, ['MUM', 'staff@crm.com']);
    
    console.log('✅ Updated staff@crm.com with city_code: MUM');
    console.log('\nNow when you upload Excel with CityCode=MUM, leads will auto-assign to this staff');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addCityCodes();
