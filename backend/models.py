from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, DateTime, Text, Enum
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
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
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
    shelf_life_category = Column(Integer) # 1: Short, 2: Medium, 3: Long
    f0_score = Column(Float, nullable=True)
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

class ChatMessage(Base):
    __tablename__ = "chat_messages"
    id = Column(Integer, primary_key=True, index=True)
    sender_id = Column(Integer, ForeignKey("users.id"))
    receiver_id = Column(Integer, ForeignKey("users.id"))
    crop_id = Column(Integer, ForeignKey("crops.id"), nullable=True)
    message = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    sender = relationship("User", foreign_keys=[sender_id])
    receiver = relationship("User", foreign_keys=[receiver_id])
    crop = relationship("Crop")

class LogisticsEscrow(Base):
    __tablename__ = "logistics_escrow"
    id = Column(Integer, primary_key=True, index=True)
    buy_request_id = Column(Integer, ForeignKey("buy_requests.id"))
    total_freight_cost = Column(Float)
    farmer_share = Column(Float)
    wholesaler_share = Column(Float)
    status = Column(String, default="pending") # pending, funded, paid_to_driver
    created_at = Column(DateTime, default=datetime.utcnow)

    buy_request = relationship("BuyRequest")
