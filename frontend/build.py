import os
import json

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"

files = {
    "utils/freshness.js": """export function calcFreshness(category, harvestDatetime, conditionScore = 80) {
  const hrs = (Date.now() - new Date(harvestDatetime).getTime()) / 3600000;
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

export function suggestPrice(marketRate, freshness) {
  let mult = freshness >= 90 ? 1.10 : freshness >= 70 ? 1.00 : freshness >= 50 ? 0.85 : 0.65;
  return Math.round(marketRate * mult * 100) / 100;
}
""",
    "data/mockData.js": """import { calcFreshness } from "../utils/freshness";

export const CROPS = [
  { id: "c1", farmerId: "f1", name: "Tomato", variety: "Hybrid", category: "C", quantityKg: 500, pricePerKg: 24, farmerAskingPrice: 26, harvestDatetime: new Date(Date.now()-8*3600000).toISOString(), photos: ["https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=400","https://images.unsplash.com/photo-1561136594-7f68af7eb768?w=400"], description: "Fresh hybrid tomatoes, machine harvested", city: "Nashik", state: "Maharashtra", locationLat: 19.9975, locationLng: 73.7898, status: "active", views: 14 },
  { id: "c2", farmerId: "f1", name: "Onion", variety: "Red Nasik", category: "B", quantityKg: 2000, pricePerKg: 18, farmerAskingPrice: 20, harvestDatetime: new Date(Date.now()-48*3600000).toISOString(), photos: ["https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=400"], description: "Premium red onions, export quality", city: "Nashik", state: "Maharashtra", locationLat: 19.9975, locationLng: 73.7898, status: "active", views: 32 }
].map(c => ({ ...c, freshnessScore: calcFreshness(c.category, c.harvestDatetime) }));

export const FARMERS = [
  { id: "f1", name: "Ramesh Patil", phone: "9876543210", role: "farmer", city: "Nashik", state: "Maharashtra", farmName: "Patil Agro Farm", farmSizeAcres: 12, primaryCrops: ["Tomato","Onion","Grape"], rating: 4.6, totalEarned: 284500, profilePhoto: "https://i.pravatar.cc/100?img=52" }
];

export const WHOLESALERS = [
  { id: "w1", name: "Vijay Traders", phone: "9543210987", role: "wholesaler", city: "Pune", state: "Maharashtra", businessName: "Vijay Agro Traders", gstNumber: "27AABCT1332L1ZQ", frequentlyCrops: ["Tomato","Onion","Potato"], rating: 4.7, totalPurchases: 142, profilePhoto: "https://i.pravatar.cc/100?img=60", locationLat: 18.5204, locationLng: 73.8567 }
];
"""
}

for path, content in files.items():
    full_path = os.path.join(base_dir, path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Created {path}")
