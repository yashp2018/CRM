-- Insert test users for development
-- Password for all users: "password123"

-- Admin user
INSERT INTO users (name, email, password, role, status) 
VALUES ('Admin User', 'admin@crm.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIxKCvj2yC', 'admin', 'active')
ON CONFLICT (email) DO UPDATE SET password = '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIxKCvj2yC';

-- Manager user
INSERT INTO users (name, email, password, role, status) 
VALUES ('Manager User', 'manager@crm.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIxKCvj2yC', 'manager', 'active')
ON CONFLICT (email) DO NOTHING;

-- Staff user
INSERT INTO users (name, email, password, role, status) 
VALUES ('Staff User', 'staff@crm.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIxKCvj2yC', 'staff', 'active')
ON CONFLICT (email) DO NOTHING;
