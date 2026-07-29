@echo off
title HelpMate AI — Frontend
echo ============================================
echo  HelpMate AI — React + Vite Frontend
echo ============================================
cd /d "%~dp0..\worknear-frontend"
echo Installing dependencies...
call npm install
echo Starting Vite dev server on port 5173...
call npm run dev
pause
