
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from app.config import DATABASE_URL


# Create the database directory if it does not exist.
if DATABASE_URL.startswith("sqlite:///"):
    database_path = DATABASE_URL.replace("sqlite:///", "", 1)
    Path(database_path).parent.mkdir(parents=True, exist_ok=True)


# Configure the database engine.
engine = create_engine(
    DATABASE_URL,
    connect_args=(
        {"check_same_thread": False}
        if DATABASE_URL.startswith("sqlite")
        else {}
    ),
    pool_pre_ping=True
)


# Create a factory for database sessions.
SessionLocal = sessionmaker(
    bind=engine,
    autocommit=False,
    autoflush=False
)


# Base class for all database models.
Base = declarative_base()


# FastAPI database dependency.
def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()
