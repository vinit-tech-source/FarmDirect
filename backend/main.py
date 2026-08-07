from fastapi import FastAPI, Depends, HTTPException, status, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime
import math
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

def haversine(lat1, lon1, lat2, lon2):
    R = 6371.0 # Earth radius in km
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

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

# --- AI GRADING ---
@app.post("/crops/grade")
def grade_crop(file: UploadFile = File(...)):
    # Mock AI Grading (YOLOv8 + OpenCV)
    # Returns F0 score, shelf_life_category, and dynamic price
    f0_score = 88.5
    shelf_life_category = 1 # Short shelf life by default for mock
    P_raw = 20.0
    P_final = P_raw * (f0_score / 100.0) * 1.1 # 10% availability multiplier
    
    return {
        "f0_score": f0_score,
        "shelf_life_category": shelf_life_category,
        "suggested_price": round(P_final, 2),
        "grade": "Grade A" if f0_score >= 80 else "Grade B"
    }

# --- CROPS ---
@app.post("/crops")
def create_crop(crop: schemas.CropCreate, farmer_id: int, db: Session = Depends(get_db)):
    db_crop = models.Crop(
        farmer_id=farmer_id,
        name=crop.name,
        variety=crop.variety,
        category=crop.category,
        shelf_life_category=crop.shelf_life_category,
        f0_score=crop.f0_score,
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
def get_all_crops(wholesaler_id: int, db: Session = Depends(get_db)):
    wholesaler = db.query(models.User).filter(models.User.id == wholesaler_id).first()
    if not wholesaler:
        raise HTTPException(status_code=404, detail="Wholesaler not found")
        
    crops = db.query(models.Crop).filter(models.Crop.status == "active").all()
    result = []
    for c in crops:
        farmer = c.farmer
        if farmer and farmer.latitude and farmer.longitude and wholesaler.latitude and wholesaler.longitude:
            distance = haversine(wholesaler.latitude, wholesaler.longitude, farmer.latitude, farmer.longitude)
        else:
            distance = 0.0 # Unknown distance
            
        # D_max logic based on Shelf Life Category
        d_max = {1: 150, 2: 500, 3: 2000}.get(c.shelf_life_category, 2000)
        
        # Geo-Distance Filtration
        if distance > d_max:
            continue
            
        result.append({
            "id": str(c.id),
            "name": c.name,
            "variety": c.variety,
            "category": c.category,
            "shelf_life_category": c.shelf_life_category or 1,
            "f0_score": c.f0_score or 0.0,
            "quantity_kg": c.quantity_kg,
            "harvest_datetime": c.harvest_datetime.isoformat(),
            "farmer_asking_price": c.farmer_asking_price,
            "min_acceptable_price": c.min_acceptable_price,
            "freshness_score": c.f0_score or 100.0,
            "condition": "Optimal" if (c.f0_score or 100) >= 80 else "Sub-optimal",
            "distance_km": round(distance, 1)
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

# --- CHAT & ESCROW ---
@app.post("/chat", response_model=schemas.ChatMessageResponse)
def send_message(msg: schemas.ChatMessageCreate, sender_id: int, db: Session = Depends(get_db)):
    db_msg = models.ChatMessage(
        sender_id=sender_id,
        receiver_id=msg.receiver_id,
        crop_id=msg.crop_id,
        message=msg.message
    )
    db.add(db_msg)
    db.commit()
    db.refresh(db_msg)
    return db_msg

@app.get("/chat/{user_id}")
def get_messages(user_id: int, other_user_id: int, db: Session = Depends(get_db)):
    msgs = db.query(models.ChatMessage).filter(
        ((models.ChatMessage.sender_id == user_id) & (models.ChatMessage.receiver_id == other_user_id)) |
        ((models.ChatMessage.sender_id == other_user_id) & (models.ChatMessage.receiver_id == user_id))
    ).order_by(models.ChatMessage.created_at).all()
    return msgs

@app.post("/escrow")
def create_escrow(escrow: schemas.EscrowCreate, db: Session = Depends(get_db)):
    req = db.query(models.BuyRequest).filter(models.BuyRequest.id == escrow.buy_request_id).first()
    if not req: raise HTTPException(status_code=404, detail="Request not found")
    
    db_escrow = models.LogisticsEscrow(
        buy_request_id=escrow.buy_request_id,
        total_freight_cost=escrow.total_freight_cost,
        farmer_share=escrow.total_freight_cost / 2,
        wholesaler_share=escrow.total_freight_cost / 2,
        status="pending"
    )
    db.add(db_escrow)
    db.commit()
    db.refresh(db_escrow)
    return {"message": "Escrow created", "escrow_id": db_escrow.id}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
