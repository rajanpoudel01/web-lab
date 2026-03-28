# Lab 6 - SETUP COMPLETE ✅

Your complete full-stack Todo application is ready! All files have been created and organized.

## 📁 Project Structure

```
lab 6/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                    # FastAPI app entry point
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   ├── deps.py                # Auth & DB dependencies
│   │   │   └── routes.py              # All API endpoints
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── config.py              # Config & secrets
│   │   │   └── security.py            # Password & JWT functions
│   │   ├── db/
│   │   │   ├── __init__.py
│   │   │   ├── database.py            # SQLAlchemy setup
│   │   │   └── models.py              # Users & Todos SQLAlchemy models
│   │   └── schemas/
│   │       ├── __init__.py
│   │       └── user.py                # Pydantic validation schemas
│   └── requirements.txt                # Python dependencies
│
├── frontend/
│   ├── index.html                      # HTML structure (login + todos)
│   ├── style.css                       # Minimalist styling (NO shadows!)
│   └── app.js                          # JavaScript API client
│
├── README.md                           # Full documentation
├── QUICKSTART.md                       # Quick start guide
├── run.bat                             # Windows run script
└── run.sh                              # Mac/Linux run script
```

## 🚀 GETTING STARTED - 3 Easy Steps

### Windows Users:
```batch
cd C:\Users\acer\OneDrive\Desktop\KAN080BCT047\lab 6
run.bat
```

Then open browser:
- Frontend: http://localhost:3000
- Backend Docs: http://localhost:8000/docs

### Mac/Linux Users:
```bash
cd ~/Desktop/KAN080BCT047/lab\ 6
bash run.sh
```

### Manual Setup (All Platforms):

**Terminal 1 - Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
python -m http.server 3000
```

## ✨ FEATURES IMPLEMENTED

### ✅ Phase 1: Backend (FastAPI + ORM)
- [x] Users table with email & hashed passwords
- [x] Todos table with user_id foreign key
- [x] Register endpoint (/register)
- [x] Login endpoint (/login) - returns user_id
- [x] User-specific todo routes with user_id filtering

### ✅ Phase 2: Frontend Integration
- [x] Login/Register forms with toggling
- [x] Session persistence (localStorage)
- [x] Auto-login on page reload
- [x] Fetch API calls to backend
- [x] Create todos linked to user
- [x] Toggle completion status
- [x] Delete todos
- [x] Error handling with user alerts

### ✅ Phase 3: Minimalist UI Design
- [x] Zero box shadows (`box-shadow: none !important;`)
- [x] Flat design throughout
- [x] 1px solid borders (#ccc, #ddd)
- [x] No gradients
- [x] Max-width 400px centered layout
- [x] Light gray background (#f8f9fa)
- [x] Ample padding (30px)
- [x] Clean, simple typography
- [x] Responsive design (mobile-friendly)

## 📋 API ENDPOINTS

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register new user |
| POST | `/login` | Login (returns token + user_id) |
| GET | `/me` | Get current user (protected) |
| GET | `/todos/{user_id}` | Get user's todos |
| POST | `/todos/{user_id}` | Create new todo |
| PUT | `/todos/{todo_id}` | Update todo completion/text |
| DELETE | `/todos/{todo_id}` | Delete todo |

## 🧪 Quick Test

### 1. Register in Frontend
- Open http://localhost:3000
- Click "Register"
- Enter email: `test@example.com`
- Enter password: `test123`
- Click "Register"

### 2. Login
- Click "Login"
- Enter same email & password
- Click "Login"

### 3. Manage Todos
- Type todo in input field
- Press Enter or click "Add"
- Click checkbox to toggle completion
- Click "Delete" to remove

## 📝 Database Location

- **Database file**: `backend/lab6_app.db` (auto-created)
- **Reset**: Delete `lab6_app.db` and restart backend

## 🔐 Security Features

- ✅ Passwords hashed with Bcrypt
- ✅ JWT token-based authentication
- ✅ User-specific data filtering
- ✅ CORS enabled for frontend
- ✅ XSS protection in frontend
- ✅ SQL injection prevention (SQLAlchemy ORM)

## 🎨 UI Components

### Login Form
- Email input with validation
- Password input field
- Login button
- Register link toggle

### Register Form
- Email input with validation
- Password input field
- Register button
- Login link toggle

### Todo Interface
- Todo input with Enter key support
- Add button
- Todo list with checkboxes
- Delete buttons per todo
- Logout button
- Empty state message

### Design System
- **Colors**: #333 (dark), white, #f8f9fa (light gray), #ccc/#ddd (borders)
- **Borders**: 1px solid
- **Shadows**: NONE
- **Layout**: Centered, max 400px
- **Spacing**: 30px padding standard

## 🔧 Dependencies

### Backend (Python)
```
fastapi              - Web framework
uvicorn              - ASGI server
sqlalchemy           - ORM database
pydantic             - Data validation
pydantic[email]      - Email validation
python-multipart     - Form data handling
passlib[bcrypt]      - Password hashing
PyJWT                - JWT tokens
```

### Frontend (Vanilla JavaScript)
- No external dependencies!
- Pure HTML5 + CSS3 + Fetch API

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 8000 in use | Change port: `uvicorn app.main:app --port 8001` |
| Port 3000 in use | Change port: `python -m http.server 3001` |
| CORS error | Make sure frontend is at localhost:3000, not file:// |
| Todos not showing | Verify you're logged in (check localStorage) |
| Login fails | Check backend is running on 8000 |
| ModuleNotFoundError | Run: `pip install -r requirements.txt` |

## 📚 Documentation Files

- **README.md** - Complete project documentation
- **QUICKSTART.md** - Quick setup guide
- **This file** - Setup checklist
- **Code comments** - Inline documentation in all files

## 🎯 Next Steps

1. **Run the application** using run.bat or run.sh
2. **Test registration & login**
3. **Create some todos**
4. **Toggle completion status**
5. **Delete todos**
6. **Logout and login again** to test persistence

## ✅ Verification Checklist

- [x] Backend files created (main.py, models, routes, schemas)
- [x] Frontend files created (index.html, app.js, style.css)
- [x] Database models with todo table and user_id FK
- [x] All API routes implemented (GET, POST, PUT, DELETE)
- [x] Login returns user_id in response
- [x] Todo filtering by user_id
- [x] Minimalist UI with no box shadows
- [x] Session persistence with localStorage
- [x] Error handling and validation
- [x] Documentation complete
- [x] Helper scripts included (run.bat, run.sh)

## 🎉 You're All Set!

Your Lab 6 project is complete and ready to run. All three phases have been implemented:
1. ✅ Backend with user authentication and todo management
2. ✅ Frontend with unified interface
3. ✅ Minimalist UI design system

**Start the app and enjoy! 🚀**

---
Created: Lab 6 - Final Integration Project
Last Updated: March 28, 2026
