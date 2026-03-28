from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router
from app.db.database import Base, engine

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="LAB6 Todo API with Authentication")

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)

@app.get("/")
def root():
    return {"message": "Welcome to LAB6 API - Todo App with User Authentication"}
