from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class SendOTP(BaseModel):
    phone: str
    role: str

class VerifyOTP(BaseModel):
    phone: str
    otp: str
    role: str

class CropCreate(BaseModel):
    name: str
    variety: Optional[str] = None
    category: str
    shelf_life_category: int
    f0_score: float
    quantity_kg: float
    harvest_datetime: str
    farmer_asking_price: float
    min_acceptable_price: float

class CropResponse(CropCreate):
    id: str
    freshness_score: float
    condition: str
    suggested_price: Optional[float] = None
    distance_km: Optional[float] = None

class ChatMessageCreate(BaseModel):
    receiver_id: int
    crop_id: Optional[int] = None
    message: str

class ChatMessageResponse(BaseModel):
    id: int
    sender_id: int
    receiver_id: int
    crop_id: Optional[int] = None
    message: str
    created_at: datetime
    
    class Config:
        orm_mode = True

class EscrowCreate(BaseModel):
    buy_request_id: int
    total_freight_cost: float
