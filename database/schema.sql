-- ============================================
-- WorkNear Database Schema
-- MySQL 8.0+
-- ============================================

CREATE DATABASE IF NOT EXISTS worknear_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE worknear_db;

-- ============================================
-- Users table
-- ============================================
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('CUSTOMER', 'WORKER', 'ADMIN') NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    is_email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    is_phone_verified BOOLEAN NOT NULL DEFAULT FALSE,
    profile_image_url VARCHAR(500),

    -- Account lockout fields
    failed_login_attempts INT NOT NULL DEFAULT 0,
    locked_until TIMESTAMP NULL,
    last_login_at TIMESTAMP NULL,

    -- Password reset OTP
    password_reset_token VARCHAR(10),
    password_reset_token_expiry TIMESTAMP NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uk_users_email UNIQUE (email),
    CONSTRAINT uk_users_phone UNIQUE (phone),
    CONSTRAINT chk_users_email CHECK (email REGEXP '^[^@]+@[^@]+\\.[^@]+$'),
    CONSTRAINT chk_users_phone CHECK (phone REGEXP '^\\+?[0-9]{10,15}$'),
    CONSTRAINT chk_users_failed_attempts CHECK (failed_login_attempts >= 0),

    INDEX idx_users_email (email),
    INDEX idx_users_phone (phone),
    INDEX idx_users_role (role),
    INDEX idx_users_active (is_active)
) ENGINE=InnoDB;

-- ============================================
-- Customers table
-- ============================================
CREATE TABLE customers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    preferred_language VARCHAR(50) DEFAULT 'English',
    emergency_contact VARCHAR(20),
    family_account_ids JSON,
    favourite_worker_ids JSON,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uk_customers_user UNIQUE (user_id),
    CONSTRAINT fk_customers_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT chk_customers_lat CHECK (latitude IS NULL OR (latitude BETWEEN -90 AND 90)),
    CONSTRAINT chk_customers_lng CHECK (longitude IS NULL OR (longitude BETWEEN -180 AND 180)),

    INDEX idx_customers_user (user_id)
) ENGINE=InnoDB;

-- ============================================
-- Workers table
-- ============================================
CREATE TABLE workers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,

    -- KYC documents (required for registration)
    aadhaar_number VARCHAR(12),
    pan_number VARCHAR(10),
    police_cert_url VARCHAR(500),
    selfie_url VARCHAR(500),

    -- Address & location
    address TEXT NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),

    -- Bank details
    bank_name VARCHAR(100),
    account_number VARCHAR(18),
    ifsc_code VARCHAR(11),
    upi_id VARCHAR(100),

    -- Skills & experience
    skills JSON,
    languages JSON,
    experience VARCHAR(50),

    -- Availability: starts FALSE until admin approves
    availability BOOLEAN NOT NULL DEFAULT FALSE,
    availability_hours JSON,

    -- Verification: starts PENDING, set to APPROVED only by admin
    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    verification_status ENUM('PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    verification_notes TEXT,
    rejection_reason TEXT,
    verified_at TIMESTAMP NULL,

    -- Performance
    rating DECIMAL(3, 2) NOT NULL DEFAULT 0.00,
    total_ratings INT NOT NULL DEFAULT 0,
    completed_tasks INT NOT NULL DEFAULT 0,
    performance_score INT NOT NULL DEFAULT 0,

    -- Earnings
    earnings_total DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    earnings_today DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    earnings_week DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    earnings_month DECIMAL(12, 2) NOT NULL DEFAULT 0.00,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uk_workers_user UNIQUE (user_id),
    CONSTRAINT uk_workers_aadhaar UNIQUE (aadhaar_number),
    CONSTRAINT uk_workers_pan UNIQUE (pan_number),
    CONSTRAINT fk_workers_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT chk_workers_aadhaar CHECK (aadhaar_number IS NULL OR aadhaar_number REGEXP '^[0-9]{12}$'),
    CONSTRAINT chk_workers_pan CHECK (pan_number IS NULL OR pan_number REGEXP '^[A-Z]{5}[0-9]{4}[A-Z]{1}$'),
    CONSTRAINT chk_workers_ifsc CHECK (ifsc_code IS NULL OR ifsc_code REGEXP '^[A-Z]{4}0[A-Z0-9]{6}$'),
    CONSTRAINT chk_workers_rating CHECK (rating >= 0 AND rating <= 5),
    CONSTRAINT chk_workers_lat CHECK (latitude IS NULL OR (latitude BETWEEN -90 AND 90)),
    CONSTRAINT chk_workers_lng CHECK (longitude IS NULL OR (longitude BETWEEN -180 AND 180)),
    CONSTRAINT chk_workers_earnings CHECK (earnings_total >= 0 AND earnings_today >= 0),

    INDEX idx_workers_verified (is_verified),
    INDEX idx_workers_availability (availability),
    INDEX idx_workers_verification_status (verification_status),
    INDEX idx_workers_location (latitude, longitude)
) ENGINE=InnoDB;

-- ============================================
-- Tasks table
-- ============================================
CREATE TABLE tasks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category ENUM('GROCERY','MEDICINE','CLEANING','COOKING','HOSPITAL',
                  'BILLS','QUEUE','PET','LUGGAGE','DOCUMENT','ELDERLY','OTHER') DEFAULT 'OTHER',
    urgency ENUM('LOW','NORMAL','URGENT','EMERGENCY') DEFAULT 'NORMAL',
    status ENUM('DRAFT','POSTED','ASSIGNED','ACCEPTED','TRAVELLING','ARRIVED',
                'IN_PROGRESS','COMPLETED','CANCELLED','DISPUTED') NOT NULL DEFAULT 'DRAFT',
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    address TEXT,
    scheduled_date DATE,
    scheduled_time TIME,
    budget DECIMAL(10, 2),
    final_price DECIMAL(10, 2),
    image_urls JSON,

    -- AI analysis fields
    ai_suggested_price DECIMAL(10, 2),
    ai_category VARCHAR(50),
    ai_difficulty VARCHAR(20),
    ai_estimated_time INT,
    ai_confidence DECIMAL(5, 2),
    ai_fraud_score INT DEFAULT 0,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_tasks_customer FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    CONSTRAINT chk_tasks_budget CHECK (budget IS NULL OR budget > 0),
    CONSTRAINT chk_tasks_title_len CHECK (CHAR_LENGTH(title) >= 5),
    CONSTRAINT chk_tasks_fraud_score CHECK (ai_fraud_score IS NULL OR (ai_fraud_score BETWEEN 0 AND 100)),

    INDEX idx_tasks_status (status),
    INDEX idx_tasks_category (category),
    INDEX idx_tasks_customer (customer_id),
    INDEX idx_tasks_location (latitude, longitude),
    INDEX idx_tasks_created (created_at)
) ENGINE=InnoDB;

-- ============================================
-- Task Assignments table
-- ============================================
CREATE TABLE task_assignments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    task_id BIGINT NOT NULL,
    worker_id BIGINT NOT NULL,
    status ENUM('OFFERED','ACCEPTED','REJECTED','TRAVELLING','ARRIVED',
                'WORKING','COMPLETED','CANCELLED') NOT NULL DEFAULT 'OFFERED',
    offered_price DECIMAL(10, 2),
    eta_minutes INT,
    distance_km DECIMAL(6, 2),
    accepted_at TIMESTAMP NULL,
    travelling_at TIMESTAMP NULL,
    arrived_at TIMESTAMP NULL,
    started_at TIMESTAMP NULL,
    completed_at TIMESTAMP NULL,
    cancelled_at TIMESTAMP NULL,
    cancel_reason TEXT,
    worker_latitude DECIMAL(10, 8),
    worker_longitude DECIMAL(11, 8),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_assignments_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    CONSTRAINT fk_assignments_worker FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE,
    CONSTRAINT chk_assignments_price CHECK (offered_price IS NULL OR offered_price > 0),

    INDEX idx_assignments_task (task_id),
    INDEX idx_assignments_worker (worker_id),
    INDEX idx_assignments_status (status)
) ENGINE=InnoDB;

-- ============================================
-- Payments table
-- ============================================
CREATE TABLE payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    task_id BIGINT NOT NULL,
    customer_id BIGINT NOT NULL,
    worker_id BIGINT,
    amount DECIMAL(10, 2) NOT NULL,
    platform_fee DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    gst DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(10, 2) NOT NULL,
    method ENUM('UPI','CREDIT_CARD','DEBIT_CARD','NET_BANKING','WALLET','CASH') NOT NULL,
    status ENUM('PENDING','PROCESSING','COMPLETED','FAILED','REFUNDED') NOT NULL DEFAULT 'PENDING',
    razorpay_order_id VARCHAR(255),
    razorpay_payment_id VARCHAR(255),
    razorpay_signature VARCHAR(512),
    transaction_id VARCHAR(255),
    payment_date TIMESTAMP NULL,
    refund_amount DECIMAL(10, 2),
    refund_reason TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_payments_task FOREIGN KEY (task_id) REFERENCES tasks(id),
    CONSTRAINT fk_payments_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
    CONSTRAINT fk_payments_worker FOREIGN KEY (worker_id) REFERENCES workers(id),
    CONSTRAINT chk_payments_amount CHECK (amount > 0),
    CONSTRAINT chk_payments_total CHECK (total_amount > 0),
    CONSTRAINT chk_payments_fee CHECK (platform_fee >= 0 AND gst >= 0),

    INDEX idx_payments_task (task_id),
    INDEX idx_payments_status (status),
    INDEX idx_payments_razorpay (razorpay_order_id),
    INDEX idx_payments_customer (customer_id)
) ENGINE=InnoDB;

-- ============================================
-- Reviews table
-- ============================================
CREATE TABLE reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    task_id BIGINT NOT NULL,
    reviewer_id BIGINT NOT NULL,
    reviewee_id BIGINT NOT NULL,
    rating INT NOT NULL,
    comment TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_reviews_task FOREIGN KEY (task_id) REFERENCES tasks(id),
    CONSTRAINT fk_reviews_reviewer FOREIGN KEY (reviewer_id) REFERENCES users(id),
    CONSTRAINT fk_reviews_reviewee FOREIGN KEY (reviewee_id) REFERENCES users(id),
    CONSTRAINT uk_review_task_reviewer UNIQUE (task_id, reviewer_id),
    CONSTRAINT chk_reviews_rating CHECK (rating BETWEEN 1 AND 5),
    CONSTRAINT chk_reviews_self CHECK (reviewer_id <> reviewee_id),

    INDEX idx_reviews_reviewee (reviewee_id),
    INDEX idx_reviews_task (task_id)
) ENGINE=InnoDB;

-- ============================================
-- Documents table (KYC uploads)
-- ============================================
CREATE TABLE documents (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    worker_id BIGINT NOT NULL,
    document_type ENUM('AADHAAR','PAN','POLICE_CERT','SELFIE','BANK_PROOF','OTHER') NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    file_name VARCHAR(255),
    file_size BIGINT,
    status ENUM('UPLOADED','UNDER_REVIEW','APPROVED','REJECTED') NOT NULL DEFAULT 'UPLOADED',
    rejection_reason TEXT,
    verified_by BIGINT NULL,
    verified_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_documents_worker FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE,
    CONSTRAINT fk_documents_verifier FOREIGN KEY (verified_by) REFERENCES users(id),
    CONSTRAINT chk_documents_size CHECK (file_size IS NULL OR file_size > 0),

    INDEX idx_documents_worker (worker_id),
    INDEX idx_documents_status (status),
    INDEX idx_documents_type (document_type)
) ENGINE=InnoDB;

-- ============================================
-- Notifications table
-- ============================================
CREATE TABLE notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('TASK','TASK_ACCEPTED','WORKER_ARRIVING','PAYMENT','PAYMENT_SUCCESS',
              'DOCUMENT_APPROVED','TASK_COMPLETED','EMERGENCY','PROMO','ACCOUNT',
              'EARNING','SYSTEM') NOT NULL DEFAULT 'SYSTEM',
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    action_url VARCHAR(500),
    metadata JSON,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

    INDEX idx_notifications_user (user_id),
    INDEX idx_notifications_unread (user_id, is_read),
    INDEX idx_notifications_created (created_at)
) ENGINE=InnoDB;

-- ============================================
-- Chat Messages table
-- ============================================
CREATE TABLE chat_messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sender_id BIGINT NOT NULL,
    receiver_id BIGINT NOT NULL,
    task_id BIGINT,
    message TEXT NOT NULL,
    message_type ENUM('TEXT','IMAGE','LOCATION','SYSTEM') NOT NULL DEFAULT 'TEXT',
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_chat_sender FOREIGN KEY (sender_id) REFERENCES users(id),
    CONSTRAINT fk_chat_receiver FOREIGN KEY (receiver_id) REFERENCES users(id),
    CONSTRAINT fk_chat_task FOREIGN KEY (task_id) REFERENCES tasks(id),
    CONSTRAINT chk_chat_self CHECK (sender_id <> receiver_id),

    INDEX idx_chat_participants (sender_id, receiver_id),
    INDEX idx_chat_task (task_id),
    INDEX idx_chat_created (created_at)
) ENGINE=InnoDB;

-- ============================================
-- Wallets table
-- ============================================
CREATE TABLE wallets (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    balance DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uk_wallets_user UNIQUE (user_id),
    CONSTRAINT fk_wallets_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT chk_wallets_balance CHECK (balance >= 0)
) ENGINE=InnoDB;

-- ============================================
-- Wallet Transactions table
-- ============================================
CREATE TABLE wallet_transactions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    wallet_id BIGINT NOT NULL,
    type ENUM('CREDIT','DEBIT') NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    description VARCHAR(255),
    reference_id VARCHAR(255),
    balance_after DECIMAL(12, 2),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_wallet_tx FOREIGN KEY (wallet_id) REFERENCES wallets(id) ON DELETE CASCADE,
    CONSTRAINT chk_wallet_tx_amount CHECK (amount > 0),

    INDEX idx_wallet_tx_wallet (wallet_id),
    INDEX idx_wallet_tx_created (created_at)
) ENGINE=InnoDB;

-- ============================================
-- Default admin user (password: Admin@1234)
-- BCrypt hash of 'Admin@1234' at strength 12
-- ============================================
INSERT INTO users (email, phone, password_hash, role, full_name, is_active, is_email_verified, is_phone_verified)
VALUES (
    'admin@worknear.com',
    '+919999900000',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQyCgfmFAc2kOdaTqXbC5H.cS',
    'ADMIN',
    'Vikram Singh (Admin)',
    TRUE, TRUE, TRUE
)
ON DUPLICATE KEY UPDATE id=id;
