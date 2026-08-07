import datetime
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models
import random

# Ensure tables exist
models.Base.metadata.create_all(bind=engine)

def seed_db():
    db = SessionLocal()
    
    # Check if we already have data
    if db.query(models.User).count() > 0:
        print("Database already contains data. Clearing and re-seeding...")
        db.query(models.LogisticsEscrow).delete()
        db.query(models.ChatMessage).delete()
        db.query(models.BuyRequest).delete()
        db.query(models.Crop).delete()
        db.query(models.FarmerProfile).delete()
        db.query(models.WholesalerProfile).delete()
        db.query(models.User).delete()
        db.commit()

    print("Seeding Users...")
    # Farmer 1
    farmer1 = models.User(
        phone="+919876543210",
        name="Ramesh Patel",
        role="farmer",
        city="Nashik",
        state="Maharashtra",
        latitude=20.0110,
        longitude=73.7903,
        is_verified=True
    )
    db.add(farmer1)
    db.commit()
    db.refresh(farmer1)

    farmer_prof1 = models.FarmerProfile(
        user_id=farmer1.id,
        farm_name="Patel Green Farms",
        farm_size_acres=5.5,
        primary_crops="Tomatoes, Onions",
        bank_account="HDFC123456789"
    )
    db.add(farmer_prof1)

    # Wholesaler 1
    whole1 = models.User(
        phone="+919123456789",
        name="Amit Agarwal",
        role="wholesaler",
        city="Mumbai",
        state="Maharashtra",
        latitude=19.0760,
        longitude=72.8777,
        is_verified=True
    )
    db.add(whole1)
    db.commit()
    db.refresh(whole1)

    whole_prof1 = models.WholesalerProfile(
        user_id=whole1.id,
        business_name="Agarwal Fresh Produce",
        gst_number="27AAAAA1234A1Z5"
    )
    db.add(whole_prof1)

    print("Seeding Crops...")
    # Crop 1: High quality tomatoes
    crop1 = models.Crop(
        farmer_id=farmer1.id,
        name="Premium Red Tomatoes",
        variety="Hybrid NS-585",
        category="CAT_C",
        shelf_life_category=1,
        f0_score=96.5,
        quantity_kg=500.0,
        harvest_datetime=datetime.datetime.utcnow(),
        farmer_asking_price=18.0,
        min_acceptable_price=16.0,
        price_per_kg=17.5
    )
    db.add(crop1)

    # Crop 2: Onions
    crop2 = models.Crop(
        farmer_id=farmer1.id,
        name="Red Onions",
        variety="Nashik Special",
        category="CAT_A",
        shelf_life_category=3,
        f0_score=92.0,
        quantity_kg=2000.0,
        harvest_datetime=datetime.datetime.utcnow() - datetime.timedelta(days=5),
        farmer_asking_price=25.0,
        min_acceptable_price=22.0,
        price_per_kg=24.0
    )
    db.add(crop2)
    db.commit()

    print("Seed data inserted successfully!")

if __name__ == "__main__":
    seed_db()
