import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\backend"

files = {
    "main.py": """from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
import schemas

app = FastAPI(title="FarmDirect API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to FarmDirect API"}

@app.post("/auth/send-otp")
def send_otp(request: schemas.SendOTP):
    # Simulated SMS OTP
    return {"message": f"OTP 1234 sent to {request.phone}"}

@app.post("/auth/verify-otp")
def verify_otp(request: schemas.VerifyOTP):
    if request.otp == "1234":
        return {"token": "fake-jwt-token-123", "role": request.role}
    raise HTTPException(status_code=400, detail="Invalid OTP")

@app.get("/crops", response_model=list[schemas.CropResponse])
def get_crops():
    # Return mock data
    return [
        {
            "id": "c1",
            "name": "Tomato",
            "variety": "Hybrid",
            "category": "C",
            "quantity_kg": 500,
            "price_per_kg": 24.0,
            "freshness_score": 68.0,
            "condition": "Moderate Risk"
        }
    ]

@app.post("/crops")
def create_crop(crop: schemas.CropCreate):
    return {"message": "Crop created successfully", "id": "new-crop-id"}

""",
    "schemas.py": """from pydantic import BaseModel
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
"""
}

for path, content in files.items():
    full_path = os.path.join(base_dir, path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Created {path}")

