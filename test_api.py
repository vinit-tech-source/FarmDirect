import requests

print("Testing Backend API...")

# 1. Test Login (Auto-creates user)
print("\n--- 1. Testing Login ---")
res = requests.post("http://127.0.0.1:8000/auth/verify-otp", json={
    "phone": "9876543210",
    "otp": "1234",
    "role": "farmer"
})
print("Login Response:", res.json())
user_id = res.json().get("user_id")

# 2. Test Crop Creation
print("\n--- 2. Testing Crop Creation ---")
if user_id:
    res2 = requests.post(f"http://127.0.0.1:8000/crops?farmer_id={user_id}", json={
        "name": "Potato",
        "variety": "Kufri",
        "category": "B",
        "quantity_kg": 1500,
        "harvest_datetime": "2026-05-10T12:00:00Z",
        "farmer_asking_price": 18.5,
        "min_acceptable_price": 16.0
    })
    print("Crop Create Response:", res2.json())

# 3. Test Fetch Crops
print("\n--- 3. Testing Fetch Marketplace Crops ---")
res3 = requests.get("http://127.0.0.1:8000/crops")
print("Crops Fetched:", res3.json())

