from fastapi import FastAPI
from app.api.routes import router

app = FastAPI(title="LAB5 Authentication API")

app.include_router(router)

@app.get("/")
def root():
    return {"message": "Welcome to LAB5 API"}