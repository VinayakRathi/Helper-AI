@echo off
title HelpMate AI — Backend
echo ============================================
echo  HelpMate AI — Spring Boot Backend
echo ============================================
cd /d "%~dp0..\worknear-backend"
echo Starting Spring Boot on port 8080...
call mvn spring-boot:run
pause
