# Lab 6 - Todo App Final Integration

A complete full-stack web application combining a **React/HTML frontend** with a **FastAPI backend**, demonstrating user authentication, todo management, and a minimalist UI design.

## Project Structure

```
lab 6/
├── backend/                 # FastAPI Backend
│   ├── app/
│   │   ├── api/
│   │   │   ├── deps.py      # Database and auth dependencies
│   │   │   └── routes.py    # All API endpoints
│   │   ├── core/
│   │   │   ├── config.py    # Secret keys and config
│   │   │   └── security.py  # Password hashing and JWT tokens
│   │   ├── db/
│   │   │   ├── database.py  # SQLAlchemy setup
│   │   │   └── models.py    # Users and Todos tables
│   │   ├── schemas/
│   │   │   └── user.py      # Pydantic models for validation
│   │   └── main.py          # FastAPI app entry point
│   └── requirements.txt      # Python dependencies
│
└── frontend/                # HTML/CSS/JavaScript Frontend
    ├── index.html           # Main HTML structure
    ├── style.css            # Minimalist UI styles
    └── app.js               # JavaScript for API calls and interactivity
```

## Features

### Phase 1: Backend (FastAPI + ORM)
- ✅ User authentication (register/login with JWT tokens)
- ✅ SQLite database with Users and Todos tables
- ✅ User-specific todo management
- ✅ CRUD operations for todos

### Phase 2: Frontend Integration
- ✅ Login/Register forms with form switching
- ✅ Todo list display filtered by user
- ✅ Add, toggle completion, and delete todos
- ✅ Auto-refresh after operations
- ✅ Session persistence using localStorage

### Phase 3: Minimalist UI
- ✅ Zero box shadows (box-shadow: none !important;)
- ✅ Flat design with 1px solid borders (#ccc, #ddd)
- ✅ Centered layout (max-width: 400px)
- ✅ Light gray background (#f8f9fa)
- ✅ Ample padding and clean typography

## API Endpoints

### Authentication
- `POST /register` - Register a new user
- `POST /login` - Login and receive JWT token + user_id
- `GET /me` - Get current user info (protected)

### Todos
- `GET /todos/{user_id}` - Get all todos for a user
- `POST /todos/{user_id}` - Create a new todo
- `PUT /todos/{todo_id}` - Update todo (toggle or edit)
- `DELETE /todos/{todo_id}` - Delete a todo

### Utility
- `GET /` - Welcome message
- `GET /users` - Get all users (protected, for testing)

## Setup & Installation

### 1. Backend Setup

```bash
# Navigate to backend directory
cd lab\ 6\backend

# Install Python dependencies
pip install -r requirements.txt

# Run the FastAPI server
uvicorn app.main:app --reload
```

The backend will start at `http://localhost:8000`

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd lab\ 6\frontend

# Option A: Use Python's built-in HTTP server
python -m http.server 3000

# Option B: Use Node.js http-server (if installed)
npx http-server -p 3000

# Option C: Open index.html directly in browser
# (may have CORS issues with local file:// protocol)
```

The frontend will be at `http://localhost:3000`

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    email VARCHAR UNIQUE NOT NULL,
    hashed_password VARCHAR NOT NULL,
    is_active BOOLEAN DEFAULT TRUE
);
```

### Todos Table
```sql
CREATE TABLE todos (
    id INTEGER PRIMARY KEY,
    text VARCHAR NOT NULL,
    completed BOOLEAN DEFAULT FALSE,
    user_id INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## Usage Flow

1. **Register/Login**
   - Open frontend at `http://localhost:3000`
   - Register a new account or login
   - Backend validates credentials and returns JWT token + user_id

2. **Manage Todos**
   - View all your todos (filtered by user_id)
   - Add new todos in the input field or by pressing Enter
   - Click checkbox to toggle completion status
   - Click "Delete" to remove a todo

3. **Session Persistence**
   - Your login session persists in localStorage
   - Close and reopen browser to resume session
   - Click "Logout" to sign out and clear session

## Testing with cURL

```bash
# Register a user
curl -X POST http://localhost:8000/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:8000/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=user@example.com&password=password123"

# Get user's todos (replace 1 with actual user_id)
curl http://localhost:8000/todos/1

# Create a todo (replace 1 with actual user_id)
curl -X POST http://localhost:8000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"text":"Buy groceries"}'

# Toggle todo completion (replace 1 with actual todo_id)
curl -X PUT http://localhost:8000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete a todo (replace 1 with actual todo_id)
curl -X DELETE http://localhost:8000/todos/1
```

## Key Implementation Details

### Backend
- **Security**: Passwords hashed with bcrypt, JWT for token authentication
- **Database**: SQLite with SQLAlchemy ORM for type-safe queries
- **CORS**: Enabled for all origins to allow frontend requests
- **Error Handling**: Proper HTTP status codes and error messages

### Frontend
- **State Management**: Uses JWT token + user_id stored in localStorage
- **API Calls**: Native fetch() API with proper headers
- **HTML Escaping**: XSS protection via escapeHtml() function
- **Form Handling**: Standard form submission with event prevention
- **UI Feedback**: Alerts for errors and success messages

### UI Design
- **No Gradients**: Pure flat colors (#333, white, #f8f9fa, #ddd)
- **No Box Shadows**: Global rule applied with !important
- **Simple Borders**: 1px solid borders for all containers
- **Responsive**: Mobile-friendly with 500px breakpoint
- **Accessible**: Semantic HTML, proper labels, keyboard support

## Troubleshooting

### CORS Error
If you see CORS errors, ensure:
- Backend is running on `http://localhost:8000`
- Frontend is accessing from `http://localhost:3000` (not `file://`)
- Backend has CORS middleware enabled (it does in main.py)

### Database Issues
- Delete `lab6_app.db` if you want to reset the database
- Tables are auto-created on first run
- Check database is in `backend/` directory

### Frontend Not Loading Todos
- Ensure you're logged in (localStorage has token and userId)
- Check browser console for errors
- Verify backend is running and accessible

## Technologies Used

- **Backend**: FastAPI, SQLAlchemy, Pydantic, JWT, Passlib/Bcrypt
- **Frontend**: Vanilla JavaScript, Fetch API
- **Database**: SQLite
- **Server**: Uvicorn (Python ASGI server)

## Future Enhancements

- Add todo categories/tags
- Implement todo due dates
- Add todo priority levels
- Email verification for registration
- Password reset functionality
- Multiple todo lists/projects per user
- Real-time updates with WebSockets
- Dark mode support

---

**Created**: Lab 6 Final Integration Project
**Design Philosophy**: Minimalist, flat, clean, and functional
