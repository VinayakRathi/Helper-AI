-- =====================================================================
-- HelpMate AI — Seed / Sample Data
-- Run AFTER schema.sql
-- =====================================================================

-- Default admin account (password: Admin@123 — BCrypt hash below)
INSERT IGNORE INTO users (email, phone, password_hash, role, full_name, is_active, is_email_verified, is_phone_verified, created_at, updated_at)
VALUES (
  'admin@helpmateai.com',
  '9000000000',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TsCb4CBwkPGKsRuOYlqoNRMU8q7.',
  'ADMIN',
  'System Admin',
  TRUE, TRUE, TRUE,
  NOW(), NOW()
);

-- Demo customer
INSERT IGNORE INTO users (email, phone, password_hash, role, full_name, is_active, is_email_verified, is_phone_verified, created_at, updated_at)
VALUES (
  'customer@demo.com',
  '9111111111',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TsCb4CBwkPGKsRuOYlqoNRMU8q7.',
  'CUSTOMER',
  'Demo Customer',
  TRUE, TRUE, TRUE,
  NOW(), NOW()
);

-- Demo worker
INSERT IGNORE INTO users (email, phone, password_hash, role, full_name, is_active, is_email_verified, is_phone_verified, created_at, updated_at)
VALUES (
  'worker@demo.com',
  '9222222222',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TsCb4CBwkPGKsRuOYlqoNRMU8q7.',
  'WORKER',
  'Demo Worker',
  TRUE, TRUE, TRUE,
  NOW(), NOW()
);
-- Password for all above: demo123 (BCrypt strength 12)
