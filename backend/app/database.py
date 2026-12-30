"""
database.py
------------
SQLite database setup via SQLAlchemy. Only used to store DEMO profiles that
the user explicitly chooses to save (via "Save Demo Profile"). No login or
authentication is required or implemented, in line with the project's
privacy-first, no-persistent-PII-by-default design.
"""

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "sqlite:///./healthwise_demo.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
