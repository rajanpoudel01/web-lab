from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.db import models
from app.schemas import user as schemas
from app.core import security
from app.api.deps import get_db, get_current_user
from typing import List

router = APIRouter()

# ==================== AUTHENTICATION ROUTES ====================

@router.post("/register", response_model=schemas.UserResponse)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    """Register a new user"""
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = security.get_password_hash(user.password)
    new_user = models.User(email=user.email, hashed_password=hashed_password)
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@router.post("/login", response_model=schemas.LoginResponse)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    """Login with email and password, returns access token and user_id"""
    # Note: OAuth2PasswordRequestForm uses 'username' field, so we pass email into it
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not security.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    
    access_token = security.create_access_token(data={"sub": user.email})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user_id": user.id
    }

@router.get("/me", response_model=schemas.UserResponse)
def read_users_me(current_user: models.User = Depends(get_current_user)):
    """Get current logged-in user"""
    return current_user

# ==================== TODO ROUTES ====================

@router.get("/todos/{user_id}", response_model=List[schemas.TodoResponse])
def get_user_todos(user_id: int, db: Session = Depends(get_db)):
    """Get all todos for a specific user"""
    todos = db.query(models.Todo).filter(models.Todo.user_id == user_id).all()
    return todos

@router.post("/todos/{user_id}", response_model=schemas.TodoResponse)
def create_todo(user_id: int, todo: schemas.TodoCreate, db: Session = Depends(get_db)):
    """Create a new todo for a specific user"""
    # Verify user exists
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    new_todo = models.Todo(text=todo.text, user_id=user_id, completed=False)
    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)
    return new_todo

@router.put("/todos/{todo_id}", response_model=schemas.TodoResponse)
def update_todo(todo_id: int, todo_update: schemas.TodoUpdate, db: Session = Depends(get_db)):
    """Update a todo (toggle completion or edit text)"""
    db_todo = db.query(models.Todo).filter(models.Todo.id == todo_id).first()
    if not db_todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    if todo_update.text is not None:
        db_todo.text = todo_update.text
    if todo_update.completed is not None:
        db_todo.completed = todo_update.completed
    
    db.commit()
    db.refresh(db_todo)
    return db_todo

@router.delete("/todos/{todo_id}")
def delete_todo(todo_id: int, db: Session = Depends(get_db)):
    """Delete a todo"""
    db_todo = db.query(models.Todo).filter(models.Todo.id == todo_id).first()
    if not db_todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    db.delete(db_todo)
    db.commit()
    return {"detail": "Todo deleted successfully"}

@router.get("/users", response_model=List[schemas.UserResponse])
def get_all_users(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    """Get all users in the database (protected route)"""
    users = db.query(models.User).all()
    return users
