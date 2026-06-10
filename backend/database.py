import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base

# Use SQLite for local development MVP to avoid needing a local Postgres setup instantly
# Can swap this to PostgreSQL URL: postgresql://user:password@localhost/farmdirect
SQLALCHEMY_DATABASE_URL = "sqlite:///./farmdirect.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
