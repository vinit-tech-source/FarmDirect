# -*- coding: utf-8 -*-
import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\backend"

files = {
    "database.py": """import os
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
""",
    "models.py": """from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, DateTime, Text, Enum
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    phone = Column(String, unique=True, index=True)
    name = Column(String, nullable=True)
    role = Column(String) # "farmer" or "wholesaler"
    profile_photo = Column(String, nullable=True)
    city = Column(String, nullable=True)
    state = Column(String, nullable=True)
    is_verified = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    farmer_profile = relationship("FarmerProfile", back_populates="user", uselist=False)
    wholesaler_profile = relationship("WholesalerProfile", back_populates="user", uselist=False)
    crops = relationship("Crop", back_populates="farmer")

class FarmerProfile(Base):
    __tablename__ = "farmer_profiles"

    user_id = Column(Integer, ForeignKey("users.id"), primary_key=True)
    farm_name = Column(String, nullable=True)
    farm_size_acres = Column(Float, nullable=True)
    primary_crops = Column(String, nullable=True) # comma separated
    bank_account = Column(String, nullable=True)

    user = relationship("User", back_populates="farmer_profile")

class WholesalerProfile(Base):
    __tablename__ = "wholesaler_profiles"

    user_id = Column(Integer, ForeignKey("users.id"), primary_key=True)
    business_name = Column(String, nullable=True)
    gst_number = Column(String, nullable=True)
    total_purchases = Column(Integer, default=0)
    rating = Column(Float, default=0.0)

    user = relationship("User", back_populates="wholesaler_profile")

class Crop(Base):
    __tablename__ = "crops"

    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String, index=True)
    variety = Column(String, nullable=True)
    category = Column(String) # A, B, C
    quantity_kg = Column(Float)
    price_per_kg = Column(Float) # Suggested
    farmer_asking_price = Column(Float)
    min_acceptable_price = Column(Float)
    harvest_datetime = Column(DateTime)
    photos = Column(String, nullable=True) # JSON string array
    description = Column(Text, nullable=True)
    status = Column(String, default="active") # active, sold
    created_at = Column(DateTime, default=datetime.utcnow)
    
    farmer = relationship("User", back_populates="crops")
    buy_requests = relationship("BuyRequest", back_populates="crop")

class BuyRequest(Base):
    __tablename__ = "buy_requests"

    id = Column(Integer, primary_key=True, index=True)
    crop_id = Column(Integer, ForeignKey("crops.id"))
    farmer_id = Column(Integer, ForeignKey("users.id"))
    wholesaler_id = Column(Integer, ForeignKey("users.id"))
    quantity_requested_kg = Column(Float)
    offered_price_per_kg = Column(Float)
    status = Column(String, default="pending") # pending, negotiating, confirmed, rejected
    created_at = Column(DateTime, default=datetime.utcnow)

    crop = relationship("Crop", back_populates="buy_requests")
"""
}

for path, content in files.items():
    full_path = os.path.join(base_dir, path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Created {path}")

