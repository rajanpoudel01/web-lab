@echo off
REM Lab 6 - Start Backend and Frontend
REM This script opens two terminals to run backend and frontend

echo === Lab 6 Todo App - Starting Services ===
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    pause
    exit /b 1
)

echo Starting Backend Server...
start cmd /k "cd backend && pip install -r requirements.txt >nul 2>&1 && uvicorn app.main:app --reload"

REM Wait a moment for backend to start
timeout /t 3 /nobreak

echo Starting Frontend Server...
start cmd /k "cd frontend && python -m http.server 3000"

echo.
echo === Services Starting ===
echo.
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:3000
echo Docs:     http://localhost:8000/docs
echo.
echo Press CTRL+C in either terminal to stop that service.
echo Close both terminals when done.
echo.

pause
