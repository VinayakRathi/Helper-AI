@echo off
title HelpMate AI — Database Setup
echo ============================================
echo  HelpMate AI — MySQL Database Setup
echo ============================================
set /p MYSQL_USER="Enter MySQL username (default: root): "
if "%MYSQL_USER%"=="" set MYSQL_USER=root
set /p MYSQL_PASS="Enter MySQL password: "

echo.
echo Creating database and running schema...
mysql -u %MYSQL_USER% -p%MYSQL_PASS% < "%~dp0..\database\schema.sql"
if %errorlevel% neq 0 (
    echo ERROR: Schema import failed. Check credentials and try again.
    pause & exit /b 1
)

echo Running seed data...
mysql -u %MYSQL_USER% -p%MYSQL_PASS% < "%~dp0..\database\data.sql"

echo.
echo ✓ Database setup complete.
echo   Default admin: admin@helpmateai.com / Admin@123
echo   Demo customer: customer@demo.com / demo123
echo   Demo worker:   worker@demo.com / demo123
echo.
pause
