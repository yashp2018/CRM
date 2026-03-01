-- Add city_code to users table for staff assignment

ALTER TABLE users 
ADD COLUMN IF NOT EXISTS city_code VARCHAR(10);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_city_code ON users(city_code, role, status);

-- Example: Update staff users with city codes
-- UPDATE users SET city_code = 'MUM' WHERE email = 'staff@crm.com';
