# HelpMate AI — Deployment Guide

---

## Local Development

### Prerequisites
| Tool    | Version | Install                        |
|---------|---------|-------------------------------|
| Java    | 17+     | https://adoptium.net           |
| Maven   | 3.9+    | https://maven.apache.org       |
| Node.js | 18+     | https://nodejs.org             |
| MySQL   | 8+      | https://dev.mysql.com/downloads|

### Steps

```bash
# 1. Clone the repo
git clone <repo-url>
cd HelpMate-AI

# 2. Setup database
scripts/setup-database.bat

# 3. Configure backend
# Edit: worknear-backend/src/main/resources/application.properties
# Set: spring.datasource.username, spring.datasource.password

# 4. Start everything
scripts/run-all.bat
```

---

## Backend Configuration

`worknear-backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/worknear_db
spring.datasource.username=YOUR_USER
spring.datasource.password=YOUR_PASS
app.jwt.secret=YOUR_256_BIT_SECRET
app.cors.allowed-origins=http://localhost:5173
```

---

## Production Checklist

- [ ] Set `spring.profiles.active=prod`
- [ ] Use environment variables for secrets (never hardcode)
- [ ] Enable HTTPS (SSL cert via Let's Encrypt)
- [ ] Set `app.cors.allowed-origins` to your actual domain
- [ ] Use Redis for OTP storage instead of in-memory
- [ ] Connect real SMS provider (Twilio) for OTP delivery
- [ ] Connect real email provider (SendGrid) for email OTPs
- [ ] Set up file storage (AWS S3 / Cloudinary) instead of local `uploads/`
- [ ] Enable MySQL connection pooling (HikariCP config)
- [ ] Set up proper logging (ELK stack or CloudWatch)
- [ ] Run `mvn clean package -Pprod` for production JAR
- [ ] Run `npm run build` for production frontend dist

---

## Build Commands

```bash
# Backend production JAR
cd worknear-backend
mvn clean package -DskipTests

# Frontend production build
cd worknear-frontend
npm run build
# Output: worknear-frontend/dist/
```

---

## Docker (optional)

```bash
# Backend
docker build -t helpmateai-backend ./worknear-backend
docker run -p 8080:8080 helpmateai-backend

# Frontend (serve with nginx)
docker build -t helpmateai-frontend ./worknear-frontend
docker run -p 80:80 helpmateai-frontend
```
