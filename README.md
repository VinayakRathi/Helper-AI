# HelpMate AI

AI-powered platform connecting customers with verified local helpers for home tasks, repairs, cleaning, and more.

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18 + Vite + MUI + Axios     |
| Backend   | Spring Boot 3.3 + Java 17 + JWT   |
| Database  | MySQL 8                           |
| AI Engine | Python FastAPI (worknear-ai/)     |

## Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8+
- Maven 3.9+

### 1. Database Setup
```bash
scripts/setup-database.bat
```

### 2. Backend
```bash
scripts/run-backend.bat
# OR: cd worknear-backend && mvn spring-boot:run
# Runs on: http://localhost:8080
```

### 3. Frontend
```bash
scripts/run-frontend.bat
# OR: cd worknear-frontend && npm install && npm run dev
# Runs on: http://localhost:5173
```

### 4. Run Everything
```bash
scripts/run-all.bat
```

## Access Points

| URL                               | Description           |
|-----------------------------------|-----------------------|
| http://localhost:5173/landing.html | Landing Page          |
| http://localhost:5173/login        | Login                 |
| http://localhost:5173/register     | Customer Register     |
| http://localhost:5173/register/worker | Worker Register    |
| http://localhost:8080/api          | API Base              |

## Demo Credentials

| Role     | Email                    | Password  |
|----------|--------------------------|-----------|
| Admin    | admin@helpmateai.com     | Admin@123 |
| Customer | customer@demo.com        | demo123   |
| Worker   | worker@demo.com          | demo123   |

## Project Structure

```
HelpMate-AI/
├── docs/                    # Documentation
├── database/                # SQL schema + seed data
│   └── migrations/          # Version-controlled migrations
├── scripts/                 # Dev automation scripts
├── worknear-backend/        # Spring Boot API
│   └── src/main/java/com/worknear/
│       ├── config/          # Security, JWT, app config
│       ├── controller/      # REST controllers
│       ├── service/         # Business logic
│       ├── repository/      # JPA repositories
│       ├── entity/          # JPA entities
│       ├── dto/             # Request/Response DTOs
│       ├── enums/           # Enumerations
│       └── exception/       # Exception handlers
├── worknear-frontend/       # React + Vite app
│   └── src/
│       ├── api/             # Axios API clients
│       ├── components/      # Reusable UI components
│       ├── contexts/        # React context providers
│       ├── hooks/           # Custom React hooks
│       ├── pages/           # Page components by role
│       ├── routes/          # React Router config
│       ├── styles/          # Global CSS
│       ├── theme/           # MUI theme config
│       └── utils/           # Helper functions + constants
├── worknear-ai/             # Python AI microservice
└── uploads/                 # Local file uploads (gitignored)
```

## Documentation

- [API Documentation](docs/API_DOCUMENTATION.md)
- [Database Design](docs/DATABASE_DESIGN.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
