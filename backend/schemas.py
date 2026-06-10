from pydantic import BaseModel
from typing import Optional, List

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
    quantity_kg: float
    harvest_datetime: str
    farmer_asking_price: float
    min_acceptable_price: float

class CropResponse(CropCreate):
    id: str
    freshness_score: float
    condition: str
