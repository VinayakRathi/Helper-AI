# HelpMate AI — API Documentation

Base URL: `http://localhost:8080/api`

All protected endpoints require: `Authorization: Bearer <jwt_token>`

---

## Authentication (`/api/auth`)

| Method | Endpoint                  | Auth | Description                  |
|--------|---------------------------|------|------------------------------|
| POST   | `/auth/login`             | ✗    | Login → returns JWT tokens   |
| POST   | `/auth/register/customer` | ✗    | Register customer            |
| POST   | `/auth/register/worker`   | ✗    | Register worker (pending)    |
| POST   | `/auth/forgot-password`   | ✗    | Request password reset OTP   |
| POST   | `/auth/reset-password`    | ✗    | Reset password with OTP      |
| POST   | `/auth/change-password`   | ✓    | Change password (logged in)  |
| POST   | `/auth/refresh-token`     | ✗    | Refresh JWT access token     |
| GET    | `/auth/me`                | ✓    | Get current user profile     |
| POST   | `/auth/logout`            | ✓    | Logout hint                  |

---

## OTP (`/api/otp`)

| Method | Endpoint        | Auth | Description              |
|--------|-----------------|------|--------------------------|
| POST   | `/otp/send`     | ✗    | Send OTP to phone/email  |
| POST   | `/otp/verify`   | ✗    | Verify OTP               |

---

## Tasks (`/api/tasks`)

| Method | Endpoint              | Auth     | Description           |
|--------|-----------------------|----------|-----------------------|
| POST   | `/tasks`              | CUSTOMER | Create a task         |
| GET    | `/tasks/my-tasks`     | CUSTOMER | Get own tasks         |
| GET    | `/tasks/available`    | WORKER   | Get available tasks   |
| GET    | `/tasks/{id}`         | ✓        | Get task by ID        |
| PUT    | `/tasks/{id}/status`  | ✓        | Update task status    |

---

## Workers (`/api/workers`)

| Method | Endpoint                         | Auth   | Description               |
|--------|----------------------------------|--------|---------------------------|
| GET    | `/workers/nearby`                | ✗      | Nearby verified workers   |
| GET    | `/workers/me`                    | WORKER | Own profile               |
| GET    | `/workers/{id}`                  | ✗      | Worker public profile     |
| PUT    | `/workers/availability`          | WORKER | Toggle availability       |
| GET    | `/workers/jobs`                  | WORKER | My jobs                   |
| PUT    | `/workers/jobs/{id}/accept`      | WORKER | Accept a job              |
| PUT    | `/workers/jobs/{id}/reject`      | WORKER | Reject a job              |
| GET    | `/workers/earnings`              | WORKER | Earnings summary          |

---

## Admin (`/api/admin`)

| Method | Endpoint                                   | Auth  | Description              |
|--------|--------------------------------------------|-------|--------------------------|
| GET    | `/admin/dashboard`                         | ADMIN | Dashboard stats          |
| GET    | `/admin/verifications/pending`             | ADMIN | Pending verifications    |
| PUT    | `/admin/verify-worker/{id}/approve`        | ADMIN | Approve worker           |
| PUT    | `/admin/verify-worker/{id}/reject`         | ADMIN | Reject worker            |
| PUT    | `/admin/verify-worker/{id}/suspend`        | ADMIN | Suspend worker           |
| PUT    | `/admin/verify-worker/{id}/ban`            | ADMIN | Ban worker               |
| PUT    | `/admin/verify-worker/{id}/restore`        | ADMIN | Restore worker           |
| GET    | `/admin/users`                             | ADMIN | All users                |
| PUT    | `/admin/users/{id}/toggle-active`          | ADMIN | Enable/disable user      |
| GET    | `/admin/reports`                           | ADMIN | Reports & analytics      |

---

## Payments (`/api/payments`)

| Method | Endpoint                   | Auth     | Description          |
|--------|----------------------------|----------|----------------------|
| POST   | `/payments/create-order`   | CUSTOMER | Create payment order |
| POST   | `/payments/verify`         | CUSTOMER | Verify payment       |
| GET    | `/payments/history`        | ✓        | Payment history      |

---

## Files (`/api/files`)

| Method | Endpoint         | Auth | Description       |
|--------|------------------|------|-------------------|
| POST   | `/files/upload`  | ✗    | Upload a file     |
| GET    | `/uploads/**`    | ✗    | Serve static file |

---

## Response Format

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2026-07-28T10:00:00"
}
```

## Error Format

```json
{
  "timestamp": "2026-07-28T10:00:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "errors": {
    "email": "Enter a valid email address"
  }
}
```
