# WorkNear Enterprise Application — Execution Guide

This document explains how to launch and run all 3 microservices of the **WorkNear** platform.

---

## ⚡ Quick Launch (One-Click)

You can launch all services automatically using the provided scripts:

### Windows Batch File (Recommended)
Double-click [run-project.bat](file:///c:/Users/vinay/Desktop/Helper/run-project.bat) or run in terminal:
```cmd
.\run-project.bat
```

### PowerShell Script
```powershell
.\run-project.ps1
```

### Node.js Script
```bash
node start-dev.js
```

---

## 🛠️ Manual Launch (Service by Service)

If you prefer launching each service individually:

### 1. Database Setup (MySQL)
Ensure MySQL is running on `localhost:3306` with database `worknear_db` created from [schema.sql](file:///c:/Users/vinay/Desktop/Helper/database/schema.sql):
```sql
mysql -u root -p < database/schema.sql
```

### 2. Python FastAPI AI Service (Port 8001)
```bash
cd worknear-ai
pip install -r requirements.txt
python -m uvicorn main:app --port 8001 --reload
```
- Swagger Documentation: `http://localhost:8001/docs`

### 3. Spring Boot Backend (Port 8080)
```bash
cd worknear-backend
mvn spring-boot:run
```
- API Base URL: `http://localhost:8080/api`

### 4. React Frontend UI (Port 5173)
```bash
cd worknear-frontend
npm install
npm run dev
```
- Web Application: `http://localhost:5173`

---

## 🔐 Default Login Credentials (from schema.sql)

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@worknear.com` | `admin123` |
| **Customer** | Register on `/register` or login |
| **Worker** | Register on `/register/worker` or login |
