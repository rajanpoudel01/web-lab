from pydantic import BaseModel, EmailStr
from typing import List

class UserCreate(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    email: str
    is_active: bool

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user_id: int

class LoginResponse(BaseModel):
    access_token: str
    token_type: str
    user_id: int


# Todo schemas
class TodoCreate(BaseModel):
    text: str

class TodoUpdate(BaseModel):
    text: str = None
    completed: bool = None

class TodoResponse(BaseModel):
    id: int
    text: str
    completed: bool
    user_id: int

    class Config:
        from_attributes = True
