# 🌱 AgriConnect — Direct Farm-to-Wholesaler Marketplace & AI Spoilage Engine

> **Final Year B.Tech / Major Project Demonstration (v2.4)**  
> **Target Audience:** External Academic Examiners & Evaluation Panel  
> **Tech Stack:** React 18, Vite, TypeScript, Tailwind/Glassmorphism CSS Tokens, Simulated YOLOv8 + OpenCV Computer Vision Engine, Biological Kinetics Formula Engine (`e^-λt`), Razorpay Route Escrow Architecture, AI Geo-Distance Routing Engine.

---

## 🎯 Executive Problem Statement & Solution

### The Core Problem in Today's Agricultural Supply Chain
In traditional Indian agriculture, smallholder farmers (`e.g., in Nashik, Pune, Satara`) bring their harvested crops (`Tomatoes, Onions, Leafy Greens, Grains`) directly to local Mandis (`APMC markets`). At these markets, middlemen **Adatiyas (Commission Agents)** dominate the pricing structure, charging **6% to 12% ad-hoc commissions**, manipulating spot rates during oversupply, and creating physical logistics barriers. Furthermore, **spoilage rates** are ignored during transit, causing 25% to 35% of perishable produce (`Category C`) to degrade before reaching city wholesalers (`Vashi, Mumbai`).

### Our AI-Powered Solution: AgriConnect
AgriConnect completely eliminates middlemen by connecting **Farmers directly to City Wholesalers** via a transparent, real-time AI marketplace featuring:
1. **Three-Tier Spoilage & Shelf-Life Categorization (`Category A, B, and C`)**: Automated sorting of crops into long-life (`1 Yr+ like Rice/Wheat`), medium-life (`1-2 Months like Onions/Potatoes`), and high-urgency perishables (`<48 Hours like Tomatoes/Spinach`).
2. **AI Computer Vision Photo Grading (`Simulated YOLOv8 + OpenCV`)**: Before a crop is listed, the farmer uploads a photo. Edge AI runs a 3-step neural check (`YOLOv8 Segmentation —> Color Histogram Ripeness —> PyTorch CNN Bruise Detection`) to establish the **Initial Visual Purity Grade (`F₀`)**.
3. **Biological Kinetics Spoilage Formula Engine (`F(t) = F₀ × e^-λt`)**: Real-time hourly computation of shelf-life decay using differential kinetics (`λ` biological decay constant, `Δt` hours elapsed, `T_env/T_opt` transit temperature ratio).
4. **Automated 50/50 Logistics Cost Split & Upfront Driver Advance**: Resolves rural village pickup friction by splitting truck freight costs **50% to the Farmer and 50% to the Wholesaler**, while advancing 100% upfront cash to local village drivers (`Model 2 Village Tempos`) via **Razorpay Route Digital Escrow**.
5. **AI Geo-Distance Recommendation Engine**: A purely software-driven logistics approach that calculates the physical transit time from the farmer to the wholesaler, checks it against the YOLO-predicted shelf life, and automatically hides crops from distant buyers if they will spoil in transit.
6. **Govt Schemes & AI Assistant**: A dedicated multilingual bot for disease diagnosis, price intelligence, and PM-KISAN subsidy routing.

---

## 🚀 How to Run the Project Locally (`For Viva & Demo`)

1. **Clone the Repository** and open the terminal.
2. **Navigate to the frontend folder**:
   ```powershell
   cd frontend
   ```
3. **Install Dependencies**:
   ```powershell
   npm install
   ```
4. **Launch the Local Development Server**:
   ```powershell
   npm run dev
   ```
5. **Open in Browser**: Navigate to **`http://localhost:5173`**

---

## 🏗️ Comprehensive Feature Walkthrough for Examiners

### 1. 🧑‍🌾 The Farmer Panel (`Ramesh Patel — Nashik`)
* **Live Dashboard:** Displays active inventory batches across Category A, B, and C, AI quality average (`Grade A 94%`), zero middleman commissions paid (`₹0`), and net profit boost (`+16.4%`).
* **Real-Time Climate & Spoilage Advisory:** Live regional weather feed (Nashik, Pune, Mumbai, Satara) computing transit decay risk (Low/Moderate/High) and optimal morning harvesting windows.
* **AI Crop Recommender:** Multi-parameter rule engine matching Kharif/Rabi/Zaid seasons, soil types (Black Cotton, Alluvial, Red Loamy), and water availability with projected yields, direct pricing, and companion crops.
* **ICAR Soil Health & N-P-K Fertilizer Hub:** Calculates basal and top-dressing requirements (Urea 45kg bags, DAP 50kg bags, MOP bags, FYM tons, biofertilizers) and multi-crop boundary pest barriers (African Marigold, Coriander, Garlic, Tur).
* **Edge AI Plant Disease Predictor:** 3-step neural diagnostic scanner (Leaf Edge Segmentation, CNN Feature Extraction, Pathogen Severity Classification) providing both chemical and organic treatment protocols.
* **Multi-Model YOLOv8 Computer Vision Suite:** Side-by-side benchmark comparison of YOLOv8-Seg (Instance Segmentation), YOLOv8-Detect (Surface Defect Localization), and YOLOv8-Cls (Color & Ripeness Classification) with latency and mAP metrics.
* **Sub-Optimal & Unsold Produce Mitigation Engine:** Interactive Decision Tree Flowchart analyzing Initial Quality ($F_0 < 80\%$) and Unsold Timeout ($\Delta t > 36\text{h}$) to automatically reroute crops to nearby APMC mandis or food processing factories (puree/dehydration).
* **Nearby Physical Markets & Processing Units:** Local radius (<35 km) market directory (Pimpalgaon APMC, Sahyadri Agro-Processing, Dindori Sub-Yard, Lasalgaon MIDC) with instant village tempo booking and upfront driver advance.
* **Govt Schemes Wizard:** Navigate to the "Govt Schemes" tab to explore interactive simulated eligibility portals for PM-KISAN, PMFBY, and AIF, pulling mocked 7/12 land records.
* **Multilingual AI Chatbot:** Floating edge assistant supporting Marathi, Hindi, and English for live Mandi rates, weather advisory, and disease diagnosis.

### 2. 🏢 The Wholesaler Market (`Amit Agarwal — Vashi APMC, Mumbai`)
* **Category Tabs & Smart Filters:** Instantly filters active farm-gate inventory based on biological urgency and AI freshness thresholds (`>80%, >90% Optimal`).
* **Coastal Transit Decay Alert:** Live warning on high coastal humidity (82% at Vashi APMC) alerting wholesalers on fungal spoilage risks and tarpaulin ventilation.
* **YOLOv8 Vision Verification:** Wholesalers can directly inspect AI grading models, defect counts, and mask ratios prior to large bulk purchases.
* **Buy & Escrow Calculator Modal:** Click **"Inspect & Buy"** on any crop to open the **Escrow & 50/50 Split Calculator**. See how the system locks `Gross Crop + 100% Transport` into escrow, pays driver directly in advance, and deduces the farmer's share automatically.

### 3. 🚚 The 50/50 Logistics Hub & AI Router
* **Visual AI Routing Engine:** Replaces hardware telematics with a smart matching dashboard.
* **Transit Climate Decay Integration:** Real-time route climate indicators (e.g. Nashik 29°C ➔ Mumbai 33°C) warning drivers and dispatchers on thermal and humidity shocks in transit.
* **Transit vs Shelf Life Math:** Visually compare the required geo-transit time (`Distance / Avg Speed`) against the AI's predicted shelf life. If transit time exceeds the freshness window, the route is rejected to prevent spoilage!

### 4. 📊 Live Mandi Rates & Trends Dashboard
* Full-screen market intelligence view accessible across Landing, Farmer, and Wholesaler views.
* Live APMC price comparison vs Government Minimum Support Price (MSP), 7-day trend indicators, and mandi location filters.

### 5. 🧠 The AI Routing & Classification Sandbox (`Mathematical Demonstration`)
* **Dual-Factor Matrix:** Combines **Initial AI Visual Grade (`F₀`)** and **Shelf Life Categories (Short, Medium, Long)** to determine market eligibility.
* **Geo-Distance Validation:** Watch the algorithm instantly compute distances using Google Maps API and enforce Maximum Allowable Distances ($D_{max}$) to automatically Accept or Reject routes based on perishability risk.

---

## 🏆 Summary of B.Tech Major Project Innovations
* ✅ **Zero Middleman Model:** Direct Farm-to-Wholesaler transaction flow saving 12% Adatiya commission.
* ✅ **Dual-Factor Crop Classification:** Tailored routing rules based on physical Quality Grade (A, B, C) and inherent Shelf Life Category.
* ✅ **YOLOv8 + OpenCV Simulation:** Visual edge checking for surface bruises and initial grade `F₀`.
* ✅ **AI Geo-Distance Routing:** Replaces hardware IoT with a purely software-driven algorithm that strictly enforces distance thresholds ($D_{max}$) to prevent in-transit spoilage.
* ✅ **50/50 Transport Cost Split:** Equitable freight sharing between farmer and wholesaler.
* ✅ **Razorpay Route Escrow Resolution:** 100% upfront driver cash advance without farmer out-of-pocket expenses.
* ✅ **Proxy Privacy System:** Masked phone numbers until deal confirmation and digital escrow lock.
* ✅ **Multilingual AI Chatbot:** Edge AI assistant for real-time market rates and crop disease diagnosis.
* ✅ **Govt Subsidy Wizard:** Interactive eligibility portal for PM-KISAN, PMFBY, and AIF schemes.

---
*Built with ❤️ for Final Year Engineering Evaluation.*
