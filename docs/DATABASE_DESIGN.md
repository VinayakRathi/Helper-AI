# HelpMate AI — Database Design

Database: MySQL 8  
Schema file: `database/schema.sql`

---

## Entity Relationship Overview

```
users ──────────── customers
     └──────────── workers
     └──────────── wallets
     └──────────── notifications

tasks ──────────── task_assignments ── workers
      └─────────── payments

workers ─────────── documents
        └─────────── reviews
```

---

## Core Tables

### `users`
Primary identity table. Stores auth credentials, role, and account status.

| Column                  | Type          | Notes                              |
|-------------------------|---------------|------------------------------------|
| id                      | BIGINT PK     | Auto-increment                     |
| email                   | VARCHAR(255)  | Unique, lowercase                  |
| phone                   | VARCHAR(20)   | Unique                             |
| password_hash           | VARCHAR(255)  | BCrypt strength 12                 |
| role                    | ENUM          | CUSTOMER / WORKER / ADMIN          |
| full_name               | VARCHAR(255)  |                                    |
| is_active               | BOOLEAN       | Account enabled flag               |
| is_email_verified       | BOOLEAN       |                                    |
| is_phone_verified       | BOOLEAN       |                                    |
| failed_login_attempts   | INT           | Lock after 5 failures              |
| locked_until            | DATETIME      | NULL = not locked                  |
| last_login_at           | DATETIME      |                                    |
| password_reset_token    | VARCHAR(10)   | 6-digit OTP                        |
| password_reset_expiry   | DATETIME      | 10-minute expiry                   |

### `workers`
KYC and professional profile for workers.

| Column                  | Type          | Notes                              |
|-------------------------|---------------|------------------------------------|
| id                      | BIGINT PK     |                                    |
| user_id                 | BIGINT FK     | → users.id                         |
| aadhaar_number          | VARCHAR(12)   | Encrypted at rest                  |
| pan_number              | VARCHAR(10)   |                                    |
| verification_status     | ENUM          | PENDING / APPROVED / REJECTED      |
| is_verified             | BOOLEAN       |                                    |
| availability            | BOOLEAN       | Online/offline toggle              |
| skills                  | JSON          | Array of skill strings             |
| languages               | JSON          | Array of language strings          |
| bank_name               | VARCHAR(100)  |                                    |
| account_number          | VARCHAR(20)   | Encrypted                          |
| ifsc_code               | VARCHAR(11)   |                                    |
| rating                  | DECIMAL(3,2)  | 0.00–5.00                          |
| completed_tasks         | INT           |                                    |
| earnings_total          | DECIMAL(10,2) |                                    |

### `tasks`
Tasks posted by customers.

| Column             | Type         | Notes                              |
|--------------------|--------------|------------------------------------|
| id                 | BIGINT PK    |                                    |
| customer_id        | BIGINT FK    | → customers.id                     |
| title              | VARCHAR(255) |                                    |
| status             | ENUM         | POSTED/ASSIGNED/IN_PROGRESS/etc.   |
| category           | ENUM         | TaskCategory                       |
| urgency            | ENUM         | LOW/NORMAL/HIGH/EMERGENCY          |
| budget             | DECIMAL(10,2)|                                    |
| latitude           | DECIMAL(10,8)|                                    |
| longitude          | DECIMAL(11,8)|                                    |
| ai_suggested_price | DECIMAL(10,2)| From AI microservice               |
| ai_fraud_score     | INT          | 0–100                              |

---

## Security Notes

- Passwords: BCrypt strength 12 (never plain text)
- Aadhaar / account numbers: encrypt at rest in production
- OTPs: stored in application memory (OtpService), expire in 5 min
- JWT: HS256, 24h access / 7d refresh
