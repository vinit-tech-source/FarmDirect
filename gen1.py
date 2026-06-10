import os

BASE = r'c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src'

def w(path, content):
    full = os.path.join(BASE, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'OK: {path}')

w('index.css', '''@import "tailwindcss";
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Noto+Sans:wght@400;500;600&display=swap");

* { box-sizing: border-box; }
html, body { font-family: "Noto Sans", sans-serif; background: #F9FAFB; color: #111827; min-height: 100vh; }
h1,h2,h3,h4,h5,h6 { font-family: "Poppins", sans-serif; }

@keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes bounce-in { 0% { transform: scale(0.8); opacity: 0; } 70% { transform: scale(1.05); } 100% { transform: scale(1); opacity: 1; } }
@keyframes notif-ring { 0%,100%{transform:rotate(0)} 10%{transform:rotate(-15deg)} 20%{transform:rotate(15deg)} 30%{transform:rotate(-10deg)} 40%{transform:rotate(10deg)} 50%{transform:rotate(0)} }
@keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }

.animate-slide-up { animation: slide-up 0.4s ease forwards; }
.animate-fade-in { animation: fade-in 0.3s ease forwards; }
.animate-bounce-in { animation: bounce-in 0.5s ease forwards; }
.animate-notif-ring { animation: notif-ring 1s ease infinite; }
.shimmer { background: linear-gradient(90deg,#e8f5e9 25%,#c8e6c9 50%,#e8f5e9 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-thumb { background: #C8E6C9; border-radius: 4px; }
''')

w('utils/freshness.js', '''export function calcFreshness(category, harvestDatetime, conditionScore = 80) {
  const hrs = (Date.now() - new Date(harvestDatetime)) / 3600000;
  const rates = { A: 0.001, B: 0.05, C: 2.5 };
  const rate = rates[category] || 0.05;
  const decay = Math.max(0, 100 - hrs * rate);
  return Math.min(100, Math.max(0, Math.round((decay * 0.7 + conditionScore * 0.3) * 10) / 10));
}

export function getConditionLabel(score) {
  if (score >= 90) return { label: "Optimal", color: "#1B5E20", bg: "#E8F5E9" };
  if (score >= 70) return { label: "Good", color: "#2E7D32", bg: "#C8E6C9" };
  if (score >= 50) return { label: "Moderate Risk", color: "#FF8F00", bg: "#FFF8E1" };
  if (score >= 30) return { label: "High Risk", color: "#E65100", bg: "#FBE9E7" };
  return { label: "Critical", color: "#C62828", bg: "#FFEBEE" };
}

export function getFreshnessColor(score) {
  if (score >= 90) return "#1B5E20";
  if (score >= 70) return "#4CAF50";
  if (score >= 50) return "#FF8F00";
  if (score >= 30) return "#E65100";
  return "#C62828";
}

export function suggestPrice(marketRate, freshness) {
  let mult = freshness >= 90 ? 1.10 : freshness >= 70 ? 1.00 : freshness >= 50 ? 0.85 : 0.65;
  return Math.round(marketRate * mult * 100) / 100;
}
''')

w('data/mockData.js', '''import { calcFreshness } from "../utils/freshness";

export const CROPS = [
  { id: "c1", farmerId: "f1", name: "Tomato", variety: "Hybrid", category: "C",
    quantityKg: 500, pricePerKg: 24, farmerAskingPrice: 26, harvestDatetime: new Date(Date.now()-8*3600000).toISOString(),
    photos: ["https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=400","https://images.unsplash.com/photo-1561136594-7f68af7eb768?w=400"],
    description: "Fresh hybrid tomatoes, machine harvested", city: "Nashik", state: "Maharashtra",
    locationLat: 19.9975, locationLng: 73.7898, status: "active", views: 14 },
  { id: "c2", farmerId: "f1", name: "Onion", variety: "Red Nasik", category: "B",
    quantityKg: 2000, pricePerKg: 18, farmerAskingPrice: 20, harvestDatetime: new Date(Date.now()-48*3600000).toISOString(),
    photos: ["https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=400"],
    description: "Premium red onions, export quality", city: "Nashik", state: "Maharashtra",
    locationLat: 19.9975, locationLng: 73.7898, status: "active", views: 32 },
  { id: "c3", farmerId: "f2", name: "Wheat", variety: "Sharbati", category: "A",
    quantityKg: 5000, pricePerKg: 22, farmerAskingPrice: 23, harvestDatetime: new Date(Date.now()-72*3600000).toISOString(),
    photos: ["https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400"],
    description: "Top grade Sharbati wheat", city: "Indore", state: "Madhya Pradesh",
    locationLat: 22.7196, locationLng: 75.8577, status: "active", views: 8 },
  { id: "c4", farmerId: "f2", name: "Banana", variety: "Robusta", category: "C",
    quantityKg: 800, pricePerKg: 32, farmerAskingPrice: 34, harvestDatetime: new Date(Date.now()-12*3600000).toISOString(),
    photos: ["https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400"],
    description: "Fresh Robusta bananas, just harvested", city: "Jalgaon", state: "Maharashtra",
    locationLat: 21.0077, locationLng: 75.5626, status: "active", views: 21 },
  { id: "c5", farmerId: "f3", name: "Potato", variety: "Kufri Jyoti", category: "B",
    quantityKg: 3000, pricePerKg: 15, farmerAskingPrice: 16, harvestDatetime: new Date(Date.now()-24*3600000).toISOString(),
    photos: ["https://images.unsplash.com/photo-1590165482129-1b8b27698780?w=400"],
    description: "Quality potatoes good for export", city: "Agra", state: "Uttar Pradesh",
    locationLat: 27.1767, locationLng: 78.0081, status: "active", views: 18 },
].map(c => ({ ...c, freshnessScore: calcFreshness(c.category, c.harvestDatetime) }));

export const FARMERS = [
  { id: "f1", name: "Ramesh Patil", phone: "9876543210", role: "farmer", city: "Nashik", state: "Maharashtra",
    farmName: "Patil Agro Farm", farmSizeAcres: 12, primaryCrops: ["Tomato","Onion","Grape"],
    rating: 4.6, totalEarned: 284500, profilePhoto: "https://i.pravatar.cc/100?img=52" },
  { id: "f2", name: "Suresh Verma", phone: "9765432109", role: "farmer", city: "Indore", state: "Madhya Pradesh",
    farmName: "Verma Krishi", farmSizeAcres: 8, primaryCrops: ["Wheat","Banana","Soybean"],
    rating: 4.3, totalEarned: 178200, profilePhoto: "https://i.pravatar.cc/100?img=48" },
  { id: "f3", name: "Anita Singh", phone: "9654321098", role: "farmer", city: "Agra", state: "Uttar Pradesh",
    farmName: "Singh Khet", farmSizeAcres: 6, primaryCrops: ["Potato","Mustard"],
    rating: 4.8, totalEarned: 96400, profilePhoto: "https://i.pravatar.cc/100?img=44" },
];

export const WHOLESALERS = [
  { id: "w1", name: "Vijay Traders", phone: "9543210987", role: "wholesaler", city: "Pune", state: "Maharashtra",
    businessName: "Vijay Agro Traders", gstNumber: "27AABCT1332L1ZQ",
    frequentlyCrops: ["Tomato","Onion","Potato"], rating: 4.7, totalPurchases: 142,
    profilePhoto: "https://i.pravatar.cc/100?img=60", locationLat: 18.5204, locationLng: 73.8567 },
  { id: "w2", name: "Mehta Wholesale", phone: "9432109876", role: "wholesaler", city: "Mumbai", state: "Maharashtra",
    businessName: "Mehta Fresh Pvt Ltd", gstNumber: "27AAFCM2741R1ZP",
    frequentlyCrops: ["Banana","Tomato","Wheat"], rating: 4.5, totalPurchases: 89,
    profilePhoto: "https://i.pravatar.cc/100?img=58", locationLat: 19.0760, locationLng: 72.8777 },
];

export const BUY_REQUESTS = [
  { id: "r1", cropId: "c1", farmerId: "f1", wholesalerId: "w1",
    quantityKg: 200, offeredPrice: 25, status: "pending", createdAt: new Date(Date.now()-2*3600000).toISOString() },
  { id: "r2", cropId: "c2", farmerId: "f1", wholesalerId: "w2",
    quantityKg: 1000, offeredPrice: 19, status: "negotiating", createdAt: new Date(Date.now()-5*3600000).toISOString() },
];

export const CHATS = {
  r2: [
    { id: "m1", senderId: "w2", text: "Hello, I am interested in your onions. Can you do 19/kg?", timestamp: new Date(Date.now()-4*3600000).toISOString(), type: "text" },
    { id: "m2", senderId: "f1", text: "Minimum I can do is 19.50 per kg. These are export quality.", timestamp: new Date(Date.now()-3.5*3600000).toISOString(), type: "text" },
    { id: "m3", senderId: "w2", text: "Ok, agreed at 19.50. Can you arrange transport?", timestamp: new Date(Date.now()-3*3600000).toISOString(), type: "text" },
  ]
};

export const MARKET_PRICES = {
  "Tomato": { Maharashtra: 22, "Uttar Pradesh": 20, "Madhya Pradesh": 21 },
  "Onion":  { Maharashtra: 17, "Uttar Pradesh": 16, "Madhya Pradesh": 15 },
  "Potato": { Maharashtra: 14, "Uttar Pradesh": 13, "Madhya Pradesh": 14 },
  "Wheat":  { Maharashtra: 21, "Uttar Pradesh": 20, "Madhya Pradesh": 22 },
  "Banana": { Maharashtra: 30, "Uttar Pradesh": 28, "Madhya Pradesh": 29 },
};

export const TRANSPORTERS = [
  { id: "t1", farmerId: "f1", driverName: "Raju Kamble", driverPhone: "9812345678",
    vehicleType: "mini_truck", vehicleNumber: "MH15AB1234", ratePerKm: 12, isDefault: true, timesUsed: 8 },
  { id: "t2", farmerId: "f1", driverName: "Sunil Bhosle", driverPhone: "9823456789",
    vehicleType: "tempo", vehicleNumber: "MH15CD5678", ratePerKm: 9, isDefault: false, timesUsed: 3 },
];

export const NOTIFICATIONS = [
  { id: "n1", type: "buy_request", title: "New Buy Request!", message: "Vijay Traders wants 200kg of Tomato @ ₹25/kg", time: "2 hrs ago", read: false, ring: true },
  { id: "n2", type: "deal_confirmed", title: "Deal Confirmed", message: "Your deal with Mehta Wholesale for Onion is confirmed", time: "5 hrs ago", read: false, ring: false },
  { id: "n3", type: "payment", title: "Payment Released", message: "₹19,500 credited to your bank account", time: "1 day ago", read: true, ring: false },
];
''')

print("Phase 1 done")
