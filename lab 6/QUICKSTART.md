# Lab 6 - Quick Start Guide

## Overview
This is a complete Todo application with:
- **Backend**: FastAPI with SQLite database and JWT authentication
- **Frontend**: HTML/CSS/JavaScript with minimalist UI design
- **Features**: User registration, login, and todo management

## Quick Start - 3 Steps

### Step 1: Install Backend Dependencies
```bash
cd "lab 6\backend"
pip install -r requirements.txt
```

### Step 2: Start Backend Server
```bash
cd "lab 6\backend"
uvicorn app.main:app --reload
```
✅ Backend running at: http://localhost:8000

### Step 3: Start Frontend
Open a new terminal and run:
```bash
cd "lab 6\frontend"
python -m http.server 3000
```
✅ Frontend available at: http://localhost:3000

## Done! 🎉
1. Open http://localhost:3000 in your browser
2. Register a new account or login
3. Start managing your todos!

## Test the API

```bash
# Register
curl -X POST http://localhost:8000/register -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\",\"password\":\"test123\"}"

# Login
curl -X POST http://localhost:8000/login -H "Content-Type: application/x-www-form-urlencoded" -d "username=test@example.com&password=test123"

# Check API is running
curl http://localhost:8000/
```

## File Structure

- `backend/app/main.py` - FastAPI application entry point
- `backend/app/db/models.py` - Database models (Users, Todos)
- `backend/app/api/routes.py` - All API endpoints
- `frontend/index.html` - Main UI structure
- `frontend/style.css` - Minimalist styling (no box shadows!)
- `frontend/app.js` - Frontend logic and API calls

## Features

✅ User Authentication (Register/Login with JWT)
✅ User-Specific Todo Management
✅ Add, Complete, and Delete Todos
✅ Session Persistence (localStorage)
✅ Minimalist UI (no shadows, flat design, 1px borders)
✅ Responsive Design (mobile-friendly)
✅ Error Handling and Validation

## Design System

- **Background**: Light gray (#f8f9fa)
- **Containers**: White with 1px #ddd borders
- **Buttons**: Flat design, 1px borders
- **No Gradients**: Pure flat colors
- **No Box Shadows**: Strictly minimalist
- **Max Width**: 400px centered layout

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Connection refused" | Make sure backend is running on port 8000 |
| CORS errors | Frontend must be at localhost:3000 (not file://) |
| No todos appear | Check if you're logged in and user_id is correct |
| Database errors | Delete `lab6_app.db` to reset (in backend folder) |

## API Documentation

Access in browser: http://localhost:8000/docs

Or manual endpoints:
- `POST /register` - Register new user
- `POST /login` - Login (returns token + user_id)
- `GET /todos/{user_id}` - Get user's todos
- `POST /todos/{user_id}` - Add new todo
- `PUT /todos/{todo_id}` - Update todo
- `DELETE /todos/{todo_id}` - Delete todo

Enjoy! 🚀
