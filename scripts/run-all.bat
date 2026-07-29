@echo off
title HelpMate AI — Full Stack Start
echo ============================================
echo  HelpMate AI — Starting All Services
echo ============================================
echo.
echo [1/3] Launching AI Service (Python FastAPI)...
start "HelpMate AI - AI Service" cmd /k "cd /d "%~dp0..\worknear-ai" && python -m uvicorn main:app --port 8001 --reload"
timeout /t 3 /nobreak > nul

echo [2/3] Launching Backend (Spring Boot)...
start "HelpMate AI - Backend" cmd /k "cd /d "%~dp0..\worknear-backend" && mvn spring-boot:run"
timeout /t 8 /nobreak > nul

echo [3/3] Launching Frontend (React + Vite)...
start "HelpMate AI - Frontend" cmd /k "cd /d "%~dp0..\worknear-frontend" && npm run dev"

echo.
echo ✓ All 3 services launching in separate windows.
echo   Landing Page: http://localhost:5173/landing.html
echo   React App:    http://localhost:5173
echo   Backend API:  http://localhost:8080/api
echo   AI Service:   http://localhost:8001/docs
echo.
pause
