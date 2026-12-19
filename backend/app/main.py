
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.router import api_router
from app.database.connection import Base, engine
from app.database import models


app = FastAPI(
    title="Universal Shopping Agent",
    description="An AI-powered universal product discovery, comparison and shopping platform",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables if they do not already exist.
Base.metadata.create_all(bind=engine)


# Register API routes.
app.include_router(api_router, prefix="/api")


@app.get("/")
def home():
    return {
        "message": "Welcome to Universal Shopping Agent API",
        "status": "running"
    }
