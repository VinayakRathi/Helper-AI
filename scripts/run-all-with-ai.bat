@echo off
title HelpMate AI Launcher
echo ===================================================
echo           Starting HelpMate AI Microservices
echo ===================================================
echo.

echo [1/3] Starting Python FastAPI AI Microservice (Port 8001)...
start "HelpMate AI Service" cmd /k "cd /d %~dp0worknear-ai && python -m uvicorn main:app --port 8001 --reload"

echo [2/3] Starting Spring Boot REST Backend (Port 8080)...
start "HelpMate Backend Service" cmd /k "cd /d %~dp0worknear-backend && mvn spring-boot:run"

echo [3/3] Starting React Vite Frontend (Port 5173)...
start "HelpMate Frontend UI" cmd /k "cd /d %~dp0worknear-frontend && npm run dev"

echo.
echo ===================================================
echo All 3 HelpMate AI microservices launched!
echo  - Frontend UI:      http://localhost:5173
echo  - Spring Boot API:  http://localhost:8080/api
echo  - Python AI Docs:   http://localhost:8001/docs
echo ===================================================
echo.
pause
