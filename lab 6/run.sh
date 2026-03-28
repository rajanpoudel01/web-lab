#!/bin/bash
# Lab 6 - Start Backend and Frontend (macOS/Linux)

echo "=== Lab 6 Todo App - Starting Services ==="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python 3 is not installed"
    exit 1
fi

# Start backend in background
echo "Starting Backend Server..."
cd backend
pip install -r requirements.txt > /dev/null 2>&1
uvicorn app.main:app --reload &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend in background
echo "Starting Frontend Server..."
cd ../frontend
python3 -m http.server 3000 &
FRONTEND_PID=$!

echo ""
echo "=== Services Started ==="
echo ""
echo "Backend:  http://localhost:8000"
echo "Frontend: http://localhost:3000"
echo "Docs:     http://localhost:8000/docs"
echo ""
echo "Press CTRL+C to stop services"
echo ""

# Wait for interruption
wait

# Cleanup
kill $BACKEND_PID 2>/dev/null
kill $FRONTEND_PID 2>/dev/null
