# -*- coding: utf-8 -*-
import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\backend"

main_path = os.path.join(base_dir, "main.py")

content = """from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime
import schemas
import models
from database import engine, get_db

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="FarmDirect API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- AUTH ---
@app.post("/auth/verify-otp")
def verify_otp(request: schemas.VerifyOTP, db: Session = Depends(get_db)):
    if request.otp != "1234":
        raise HTTPException(status_code=400, detail="Invalid OTP")
        
    user = db.query(models.User).filter(models.User.phone == request.phone).first()
    
    # Auto-register if new
    if not user:
        user = models.User(phone=request.phone, role=request.role)
        db.add(user)
        db.commit()
        db.refresh(user)
        
    return {
        "token": f"user-{user.id}", # MVP Fake Token
        "user_id": user.id,
        "role": user.role,
        "is_verified": user.is_verified,
        "name": user.name
    }

# --- CROPS ---
@app.post("/crops")
def create_crop(crop: schemas.CropCreate, farmer_id: int, db: Session = Depends(get_db)):
    db_crop = models.Crop(
        farmer_id=farmer_id,
        name=crop.name,
        variety=crop.variety,
        category=crop.category,
        quantity_kg=crop.quantity_kg,
        harvest_datetime=datetime.fromisoformat(crop.harvest_datetime.replace('Z', '+00:00')),
        farmer_asking_price=crop.farmer_asking_price,
        min_acceptable_price=crop.min_acceptable_price
    )
    db.add(db_crop)
    db.commit()
    db.refresh(db_crop)
    return {"message": "Crop created", "crop_id": db_crop.id}

@app.get("/crops", response_model=list[schemas.CropResponse])
def get_all_crops(db: Session = Depends(get_db)):
    crops = db.query(models.Crop).filter(models.Crop.status == "active").all()
    # In reality, we'd calculate freshness dynamically here
    result = []
    for c in crops:
        result.append({
            "id": str(c.id),
            "name": c.name,
            "variety": c.variety,
            "category": c.category,
            "quantity_kg": c.quantity_kg,
            "harvest_datetime": c.harvest_datetime.isoformat(),
            "farmer_asking_price": c.farmer_asking_price,
            "min_acceptable_price": c.min_acceptable_price,
            "freshness_score": 100.0, # Placeholder
            "condition": "Optimal"
        })
    return result

@app.get("/crops/farmer/mine")
def get_farmer_crops(farmer_id: int, db: Session = Depends(get_db)):
    crops = db.query(models.Crop).filter(models.Crop.farmer_id == farmer_id).all()
    return crops

# --- BUY REQUESTS ---
@app.post("/requests")
def create_buy_request(crop_id: int, wholesaler_id: int, qty: float, price: float, db: Session = Depends(get_db)):
    crop = db.query(models.Crop).filter(models.Crop.id == crop_id).first()
    if not crop: raise HTTPException(status_code=404, detail="Crop not found")
    
    req = models.BuyRequest(
        crop_id=crop_id,
        farmer_id=crop.farmer_id,
        wholesaler_id=wholesaler_id,
        quantity_requested_kg=qty,
        offered_price_per_kg=price
    )
    db.add(req)
    db.commit()
    db.refresh(req)
    return {"message": "Request sent", "request_id": req.id}

"""

with open(main_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Backend API endpoints configured successfully!")
