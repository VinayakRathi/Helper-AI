# 🚀 HelpMate AI — How to Run the Project

Welcome to **HelpMate AI**, an AI-powered microservices platform connecting elderly people, busy professionals, and individuals with trusted, police-verified helpers for everyday tasks.

---

## 🏗️ Architecture Overview

The project consists of 3 microservices:

| Service | Technology | Port | Access Link / Swagger |
| :--- | :--- | :--- | :--- |
| **Frontend UI** | React 18, Vite, Material UI (MUI), Emotion | `5173` | [http://localhost:5173](http://localhost:5173) |
| **Backend REST API** | Java 21, Spring Boot 3.3, H2 Database, Spring Security (JWT) | `8080` | [http://localhost:8080/api](http://localhost:8080/api) |
| **AI Microservice** | Python 3.10+, FastAPI, Uvicorn, Pydantic, NumPy | `8001` | [http://localhost:8001/docs](http://localhost:8001/docs) |

---

## 📋 Prerequisites

Ensure you have the following installed on your system:
- **Node.js**: `v18.0.0` or higher ([Download Node.js](https://nodejs.org/))
- **Java JDK**: Version 21 ([Download Java 21](https://www.oracle.com/java/technologies/downloads/))
- **Apache Maven**: `3.8+` or `3.9+` ([Download Maven](https://maven.apache.org/download.cgi))
- **Python**: `3.10` or higher ([Download Python](https://www.python.org/))

---

## ⚡ Option 1: One-Click Instant Start (Recommended)

Simply run the unified launcher script located in the project root folder:

### On Windows:
1. Double-click **`run-all.bat`** in the project directory:
   `c:\Users\vinay\Desktop\Helper\run-all.bat`
2. Or run it via PowerShell / CMD:
   ```cmd
   .\run-all.bat
   ```

This will automatically launch all 3 microservices in separate terminal windows!

---

## 🛠️ Option 2: Running Microservices Individually

If you prefer to start each service manually in separate terminal windows, follow these steps:

### 1️⃣ Start Python AI Microservice (Port 8001)
```bash
cd worknear-ai
pip install -r requirements.txt
python -m uvicorn main:app --port 8001 --reload
```
*Verify AI Service*: Open [http://localhost:8001/docs](http://localhost:8001/docs) or [http://localhost:8001/health](http://localhost:8001/health).

---

### 2️⃣ Start Spring Boot Backend API (Port 8080)
```bash
cd worknear-backend
mvn spring-boot:run
```
*Verify Backend*: Open H2 Database Console at [http://localhost:8080/h2-console](http://localhost:8080/h2-console)
- **JDBC URL**: `jdbc:h2:mem:worknear_db`
- **User**: `sa`
- **Password**: *(leave blank)*

---

### 3️⃣ Start React Frontend UI (Port 5173)
```bash
cd worknear-frontend
npm install
npm run dev
```
*Verify Frontend*: Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔑 Pre-seeded Demo Credentials

The backend automatically seeds ready-to-use demo accounts on startup:

| Role | Email / Identifier | Password | Access / Features |
| :--- | :--- | :--- | :--- |
| 🛡️ **Admin** | `admin@worknear.com` | `admin123` | Analytics dashboard, verification queue, platform health |
| 👤 **Customer** | `customer@demo.com` | `demo123` | Post tasks, AI price estimation, live tracking, wallet |
| 👷 **Helper / Worker** | `worker@demo.com` | `demo123` | Online toggle, job board, accept tasks, view earnings |

> 💡 **Quick Login**: On the login page ([http://localhost:5173/login](http://localhost:5173/login)), you can also click the quick demo chips (**"Customer Demo"**, **"Worker Demo"**, **"Admin Demo"**) to sign in instantly!

---

## 🔍 Microservice Port Map & Troubleshooting

If a port is blocked or in use:
- **Change Frontend Port**: Edit `worknear-frontend/vite.config.js` (`server.port: 5173`)
- **Change Backend Port**: Edit `worknear-backend/src/main/resources/application.properties` (`server.port=8080`)
- **Change AI Service Port**: Edit startup command `--port 8001` and `application.properties` (`app.ai.service-url=http://localhost:8001`)

---

## 🛠️ Verification & Build Commands

- **Test Backend Compilation**:
  ```bash
  cd worknear-backend
  mvn test-compile
  ```
- **Test Frontend Build**:
  ```bash
  cd worknear-frontend
  npm run build
  ```

---

*HelpMate AI © 2026 — Built with React, Spring Boot & FastAPI*
