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
* **Interactive AI Photo Grading Check:** Tapping **"List New Crop (AI Grading)"** opens the listing modal. Watch the real-time 3-step neural network check (`YOLOv8 Segmentation —> Color Histogram —> CNN Defect Check`) and auto-populate suggested pricing vs eNAM rates.
* **Govt Schemes Wizard:** Navigate to the "Govt Schemes" tab to explore interactive simulated eligibility portals for PM-KISAN, PMFBY, and AIF, pulling mocked 7/12 land records.
* **Multilingual AI Chatbot:** A floating edge assistant ready to chat in local languages, fetch live Mandi rates, and diagnose uploaded leaf pictures using PyTorch models.

### 2. 🏢 The Wholesaler Market (`Amit Agarwal — Vashi APMC, Mumbai`)
* **Category Tabs & Smart Filters:** Instantly filters active farm-gate inventory based on biological urgency and AI freshness thresholds (`>80%, >90% Optimal`).
* **Buy & Escrow Calculator Modal:** Click **"Inspect & Buy"** on any crop to open the **Escrow & 50/50 Split Calculator**. See how the system locks `Gross Crop + 100% Transport` into escrow, pays driver directly in advance, and deduces the farmer's share automatically.

### 3. 🚚 The 50/50 Logistics Hub & AI Router
* **Visual AI Routing Engine:** Replaces hardware telematics with a smart matching dashboard. 
* **Transit vs Shelf Life Math:** Visually compare the required geo-transit time (`Distance / Avg Speed`) against the AI's predicted shelf life. If transit time exceeds the freshness window, the route is rejected to prevent spoilage!

### 4. 🧠 The AI Spoilage & Freshness Sandbox (`Mathematical Demonstration`)
* **Interactive Sliders:** Adjust **Initial Visual Grade (`F₀`)**, **Hours Elapsed Since Harvest (`Δt`)**, and **Live Transit Ambient Temperature (`T_env`)** across three distinct crop varieties.
* **Real-Time Formula Output:** Watch the exponential spoilage formula recalculate instantly (`F(t) = F₀ × e^-λt`) and shift condition badges based on risk.

---

## 🏆 Summary of B.Tech Major Project Innovations
* ✅ **Zero Middleman Model:** Direct Farm-to-Wholesaler transaction flow saving 12% Adatiya commission.
* ✅ **Three Spoilage Categories (`Category A, B, C`):** Tailored shelf-life rules for Grains, Onions, and Perishables.
* ✅ **YOLOv8 + OpenCV Simulation:** Visual edge checking for surface bruises and initial grade `F₀`.
* ✅ **Biological Spoilage Equation (`e^-λt`):** Dynamic quality scoring over time and temperature.
* ✅ **50/50 Transport Cost Split:** Equitable freight sharing between farmer and wholesaler.
* ✅ **Razorpay Route Escrow Resolution:** 100% upfront driver cash advance without farmer out-of-pocket expenses.
* ✅ **Proxy Privacy System:** Masked phone numbers until deal confirmation and digital escrow lock.
* ✅ **Multilingual AI Chatbot:** Edge AI assistant for real-time market rates and crop disease diagnosis.
* ✅ **Govt Subsidy Wizard:** Interactive eligibility portal for PM-KISAN, PMFBY, and AIF schemes.
* ✅ **AI Geo-Distance Routing:** Replaced hardware-heavy IoT with a purely software-driven matchmaking algorithm that ensures crops are sold within reachable freshness radiuses.

---
*Built with ❤️ for Final Year Engineering Evaluation.*
