-- Staff Module Schema Update
-- Add new columns to customers table

ALTER TABLE customers 
ADD COLUMN IF NOT EXISTS stage VARCHAR(20) CHECK (stage IN ('PENDING', 'IN_PROGRESS', 'FOLLOW_UP', 'COMPLETED')) DEFAULT 'PENDING',
ADD COLUMN IF NOT EXISTS attempt_count INT DEFAULT 0,
ADD COLUMN IF NOT EXISTS next_follow_up TIMESTAMP;

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_customers_assigned_stage ON customers(assigned_to, stage);
CREATE INDEX IF NOT EXISTS idx_customers_next_follow_up ON customers(next_follow_up);
CREATE INDEX IF NOT EXISTS idx_call_logs_customer ON call_logs(customer_id);

-- Update existing records
UPDATE customers SET stage = 'PENDING' WHERE stage IS NULL;
UPDATE customers SET attempt_count = 0 WHERE attempt_count IS NULL;
