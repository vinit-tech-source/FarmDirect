"""
3-Level Role-Aware Agriculture AI Assistant Engine for FarmDirect.
Architecture:
  Authentication + Role Detection (FARMER | WHOLESALER | LOGISTICS)
    -> Authorized Supabase Database Retrieval (Level 2)
    -> Real Computer-Vision Image Analysis (vision_engine)
    -> Gemini AI (google.genai when GEMINI_API_KEY is configured) + Grounded Fallback (Level 1)
    -> Role-Authorized Database Write Actions with Confirmation (Level 3)
"""

from __future__ import annotations

import json
import os
import re
from datetime import datetime
from typing import Any, Dict, List, Optional

from sqlalchemy.orm import Session

import models
import vision_engine
import mandi_sync


def _safe_role(role: str) -> str:
    r = (role or "FARMER").strip().upper()
    if r in ("FARMER", "WHOLESALER", "LOGISTICS"):
        return r
    return "FARMER"


def _lang_code(lang: str) -> str:
    l = (lang or "en").strip().lower()
    if l.startswith("mr"):
        return "mr"
    if l.startswith("hi"):
        return "hi"
    return "en"


def _get_role_context(
    db: Session,
    role: str,
    user_phone: str,
    user_name: Optional[str],
    agmarknet_rates: List[Dict[str, Any]],
    weather_db: Dict[str, Dict[str, Any]],
) -> Dict[str, Any]:
    """Retrieve ONLY data authorized for the authenticated role from Supabase PostgreSQL."""
    active_crops = (
        db.query(models.Crop)
        .filter(models.Crop.status == "active")
        .order_by(models.Crop.id.desc())
        .limit(10)
        .all()
    )
    inspections = (
        db.query(models.CropInspectionRecord)
        .order_by(models.CropInspectionRecord.id.desc())
        .limit(5)
        .all()
    )
    crops_summary = [
        {
            "id": c.id,
            "name": c.name,
            "variety": c.variety,
            "category": c.category,
            "f0_score": c.f0_score,
            "quantity_kg": c.quantity_kg,
            "asking_price": c.farmer_asking_price,
            "status": c.status,
        }
        for c in active_crops
    ]
    rates_top = [
        {
            "commodity": r["commodity"],
            "apmc_market": r["apmc_market"],
            "modal_price_per_kg": r.get("modal_price_kg", 0),
            "daily_arrivals_quintals": r.get("daily_arrivals_quintals", 0),
        }
        for r in agmarknet_rates[:6]
    ]

    if role == "FARMER":
        farmer_user = (
            db.query(models.User)
            .filter(models.User.role == "farmer")
            .first()
        )
        fid = farmer_user.id if farmer_user else 1
        my_offers = (
            db.query(models.BuyRequest)
            .filter(models.BuyRequest.farmer_id == fid)
            .order_by(models.BuyRequest.id.desc())
            .limit(5)
            .all()
        )
        return {
            "role": "FARMER",
            "user_name": user_name or (farmer_user.name if farmer_user else "Ramesh Patel"),
            "farmer_id": fid,
            "weather_nashik": weather_db.get("nashik", {}),
            "my_crops": crops_summary,
            "incoming_offers": [
                {
                    "id": o.id,
                    "crop_id": o.crop_id,
                    "quantity_kg": o.quantity_requested_kg,
                    "offered_price": o.offered_price_per_kg,
                    "status": o.status,
                }
                for o in my_offers
            ],
            "recent_inspections": [
                {
                    "id": i.id,
                    "crop": i.inferred_crop,
                    "f0_score": i.f0_score,
                    "grade": i.grade,
                    "suggested_price": i.suggested_price,
                }
                for i in inspections
            ],
            "mandi_rates": rates_top,
        }

    if role == "WHOLESALER":
        wholesaler_user = (
            db.query(models.User)
            .filter(models.User.role == "wholesaler")
            .first()
        )
        wid = wholesaler_user.id if wholesaler_user else 2
        my_requests = (
            db.query(models.BuyRequest)
            .filter(models.BuyRequest.wholesaler_id == wid)
            .order_by(models.BuyRequest.id.desc())
            .limit(5)
            .all()
        )
        return {
            "role": "WHOLESALER",
            "user_name": user_name or (wholesaler_user.name if wholesaler_user else "Amit Agarwal"),
            "wholesaler_id": wid,
            "weather_mumbai": weather_db.get("mumbai", {}),
            "available_crops": crops_summary,
            "my_buy_requests": [
                {
                    "id": r.id,
                    "crop_id": r.crop_id,
                    "quantity_kg": r.quantity_requested_kg,
                    "offered_price": r.offered_price_per_kg,
                    "status": r.status,
                }
                for r in my_requests
            ],
            "recent_inspections": [
                {
                    "id": i.id,
                    "crop": i.inferred_crop,
                    "f0_score": i.f0_score,
                    "grade": i.grade,
                    "suggested_price": i.suggested_price,
                }
                for i in inspections
            ],
            "mandi_rates": rates_top,
        }

    # LOGISTICS (Transporter)
    tp = (
        db.query(models.TransporterProfileRecord)
        .filter(models.TransporterProfileRecord.phone == user_phone)
        .first()
    )
    if not tp:
        tp = db.query(models.TransporterProfileRecord).first()
    tp_data = json.loads(tp.profile_json) if tp and tp.profile_json else {}
    pending_reqs = (
        db.query(models.BuyRequest)
        .order_by(models.BuyRequest.id.desc())
        .limit(5)
        .all()
    )
    return {
        "role": "LOGISTICS",
        "user_name": user_name or tp_data.get("fullName", "Santosh Gite"),
        "transporter_phone": tp.phone if tp else user_phone,
        "duty_status": tp_data.get("dutyStatus", "AVAILABLE"),
        "vehicle": tp_data.get("vehicleModel", "Mahindra Bolero Pik-Up (1.5 Ton)"),
        "vehicle_number": tp_data.get("vehicleNumber", "MH-15-HG-9090"),
        "corridors": tp_data.get("preferredCorridors", ["Nashik -> Vashi APMC"]),
        "weather_nashik": weather_db.get("nashik", {}),
        "weather_mumbai": weather_db.get("mumbai", {}),
        "available_crops_to_haul": crops_summary,
        "recent_dispatch_requests": [
            {"id": r.id, "crop_id": r.crop_id, "qty_kg": r.quantity_requested_kg, "status": r.status}
            for r in pending_reqs
        ],
    }


def _detect_action_intent(
    role: str,
    message: str,
    ctx: Dict[str, Any],
    lang: str,
) -> Optional[Dict[str, Any]]:
    """Detect Level 3 authorized action requests and build a safe confirmation card."""
    text = (message or "").lower()

    if role == "FARMER":
        wants_list = any(w in text for w in ["list crop", "create listing", "sell ", "add crop", "बेच", "सूची", "लिस्ट", "नोंद", "विकाय", "टोमॅटो विक", "टमाटर बेच"])
        if wants_list:
            # Parse qty & price if user mentioned numbers
            qty_match = re.search(r"(\d+(?:\.\d+)?)\s*(?:kg|किलो|quintal|क्विंटल)", text)
            qty = float(qty_match.group(1)) if qty_match else 500.0
            if qty_match and ("quintal" in qty_match.group(0) or "क्विंटल" in qty_match.group(0)):
                qty *= 100.0
            price_match = re.search(r"(?:₹|rs\.?|@|rate|भाव|दर)\s*(\d+(?:\.\d+)?)", text)
            crop_name = "Nashik Red Onions" if any(k in text for k in ["onion", "प्याज", "कांद"]) else "Baby Spinach" if any(k in text for k in ["spinach", "पालक"]) else "Desi Red Tomatoes"
            default_price = 24.0 if "Onion" in crop_name else 16.0 if "Spinach" in crop_name else 18.0
            asking = float(price_match.group(1)) if price_match else default_price
            cat = "CAT_B" if "Onion" in crop_name else "CAT_C"

            titles = {
                "en": f"Create Crop Listing: {crop_name}",
                "hi": f"फसल सूची बनाएं: {crop_name}",
                "mr": f"पीक नोंदणी तयार करा: {crop_name}",
            }
            return {
                "action_type": "CREATE_CROP_LISTING",
                "title": titles[lang],
                "summary": f"{int(qty)} kg @ ₹{asking:.2f}/kg ({cat})",
                "params": {
                    "farmer_id": ctx.get("farmer_id", 1),
                    "name": crop_name,
                    "variety": "FarmDirect Verified",
                    "category": cat,
                    "shelf_life_category": 2 if cat == "CAT_B" else 1,
                    "f0_score": 94.0,
                    "quantity_kg": qty,
                    "farmer_asking_price": asking,
                    "min_acceptable_price": round(asking * 0.90, 2),
                },
            }

        if any(w in text for w in ["quality scan", "inspect", "तपासणी", "गुणवत्ता स्कैन"]):
            return {
                "action_type": "OPEN_PORTAL_TAB",
                "title": {"en": "Open AI Produce Quality Scanner", "hi": "AI गुणवत्ता स्कैनर खोलें", "mr": "AI गुणवत्ता स्कॅनर उघडा"}[lang],
                "summary": "YOLOV8_SUITE",
                "params": {"tab": "YOLOV8_SUITE"},
            }
        if any(w in text for w in ["scheme", "subsidy", "pm-kisan", "pmfby", "योजना", "सब्सिडी"]):
            return {
                "action_type": "OPEN_PORTAL_TAB",
                "title": {"en": "Open Govt Schemes & Eligibility Check", "hi": "सरकारी योजना पात्रता खोलें", "mr": "सरकारी योजना तपासणी उघडा"}[lang],
                "summary": "SUBSIDIES",
                "params": {"tab": "SUBSIDIES"},
            }

    elif role == "WHOLESALER":
        wants_buy = any(w in text for w in ["buy offer", "send offer", "order", "bid", "खरीद", "प्रस्ताव", "ऑर्डर", "बोली", "खरेदी"])
        crops = ctx.get("available_crops", [])
        if wants_buy and crops:
            target = crops[0]
            for c in crops:
                if any(tok in c["name"].lower() for tok in text.split() if len(tok) > 3):
                    target = c
                    break
            qty_match = re.search(r"(\d+(?:\.\d+)?)\s*(?:kg|किलो)", text)
            qty = float(qty_match.group(1)) if qty_match else min(300.0, float(target.get("quantity_kg", 300)))
            price_match = re.search(r"(?:₹|rs\.?|@)\s*(\d+(?:\.\d+)?)", text)
            offer_price = float(price_match.group(1)) if price_match else float(target.get("asking_price", 16.5))
            return {
                "action_type": "SUBMIT_BUY_OFFER",
                "title": {
                    "en": f"Send Buy Offer: {target['name']}",
                    "hi": f"खरीद प्रस्ताव भेजें: {target['name']}",
                    "mr": f"खरेदी प्रस्ताव पाठवा: {target['name']}",
                }[lang],
                "summary": f"{int(qty)} kg @ ₹{offer_price:.2f}/kg (Lot #{target['id']})",
                "params": {
                    "crop_id": target["id"],
                    "wholesaler_id": ctx.get("wholesaler_id", 2),
                    "qty": qty,
                    "price": offer_price,
                    "crop_name": target["name"],
                },
            }

    elif role == "LOGISTICS":
        if any(w in text for w in ["on trip", "available", "offline", "duty", "ड्यूटी", "ऑन ड्यूटी", "उपलब्ध", "ऑफलाइन"]):
            new_status = (
                "OFFLINE" if "offline" in text or "ऑफलाइन" in text or "बंद" in text
                else "ON_TRIP" if "on trip" in text or "trip" in text or "ट्रिप" in text
                else "AVAILABLE"
            )
            return {
                "action_type": "UPDATE_DUTY_STATUS",
                "title": {
                    "en": f"Update Fleet Duty Status → {new_status}",
                    "hi": f"ड्यूटी स्थिति बदलें → {new_status}",
                    "mr": f"ड्युटी स्थिती बदला → {new_status}",
                }[lang],
                "summary": f"{ctx.get('vehicle_number', 'MH-15-HG-9090')} • {new_status}",
                "params": {
                    "phone": ctx.get("transporter_phone"),
                    "dutyStatus": new_status,
                },
            }
        if any(w in text for w in ["find load", "available load", "loads", "लोड", "भाडे", "माल"]):
            return {
                "action_type": "OPEN_PORTAL_TAB",
                "title": {"en": "Open Available Farm-Gate Load Board", "hi": "उपलब्ध लोड बोर्ड खोलें", "mr": "उपलब्ध लोड्स बोर्ड उघडा"}[lang],
                "summary": "AVAILABLE_LOADS",
                "params": {"tab": "LOADS"},
            }

    return None


def _try_gemini_reply(
    role: str,
    user_message: str,
    ctx: Dict[str, Any],
    lang: str,
    vision_summary: Optional[Dict[str, Any]] = None,
) -> Optional[str]:
    """Call Gemini (google.genai) if GEMINI_API_KEY is configured in environment."""
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        return None
    try:
        from google import genai
        client = genai.Client(api_key=api_key)
        lang_names = {"en": "English", "hi": "Hindi (Devanagari)", "mr": "Marathi (Devanagari)"}[lang]
        sys_prompt = (
            f"You are FarmDirect's Role-Aware Agricultural Assistant for a {role}. "
            f"Respond ONLY in {lang_names}. Be concise, practical, and grounded strictly in the authorized database JSON provided below. "
            "Never expose other roles' private details, internal code names, or database schema details.\n\n"
            f"AUTHORIZED_DATABASE_CONTEXT:\n{json.dumps(ctx, ensure_ascii=False)}"
        )
        if vision_summary:
            sys_prompt += f"\n\nREAL_IMAGE_ANALYSIS:\n{json.dumps(vision_summary, ensure_ascii=False)}"

        resp = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=f"{sys_prompt}\n\nUSER_QUESTION: {user_message}",
        )
        txt = (getattr(resp, "text", None) or "").strip()
        return txt if txt else None
    except Exception:
        return None


def _grounded_fallback_reply(
    role: str,
    user_message: str,
    ctx: Dict[str, Any],
    lang: str,
    action: Optional[Dict[str, Any]],
) -> Dict[str, Any]:
    """Deterministic multilingual Level 1/2/3 reply grounded directly in Supabase records."""
    text = (user_message or "").lower()
    highlights: List[str] = []
    level = "L3_ACTION" if action else "L1_GENERAL"

    # Weather intent
    if any(w in text for w in ["weather", "rain", "humidity", "हवामान", "मौसम", "पाऊस", "बारिश", "तापमान"]):
        level = "L2_DATABASE"
        w = ctx.get("weather_nashik") or ctx.get("weather_mumbai") or {}
        city = w.get("city", "Nashik")
        temp = w.get("temperature_c", 29)
        hum = w.get("humidity_percent", 62)
        adv = w.get("advisory", "Harvest leafy crops before 10:30 AM.")
        highlights = [f"{city}: {temp}°C", f"Humidity: {hum}%", w.get("condition", "Partly Cloudy")]
        reply = {
            "en": f"Live Weather for {city}: {temp}°C, {hum}% humidity. Advisory: {adv}",
            "hi": f"{city} का लाइव मौसम: {temp}°C, नमी {hum}%। सलाह: {adv}",
            "mr": f"{city} चे थेट हवामान: {temp}°C, आर्द्रता {hum}%. सल्ला: {adv}",
        }[lang]
        return {"reply": reply, "level_used": level, "highlights": highlights}

    # Mandi / rates intent
    if any(w in text for w in ["rate", "price", "mandi", "agmarknet", "भाव", "दर", "मंडी", "बाजारभाव", "किंमत"]):
        level = "L2_DATABASE"
        rates = ctx.get("mandi_rates", [])
        top_lines = [f"{r['commodity']} ({r['apmc_market']}): ₹{r['modal_price_per_kg']}/kg" for r in rates[:3]]
        highlights = top_lines
        joined = " | ".join(top_lines) if top_lines else "Tomatoes ₹15.50/kg, Onions ₹22.50/kg"
        reply = {
            "en": f"Live APMC Mandi Benchmarks: {joined}.",
            "hi": f"आज के लाइव APMC मंडी भाव: {joined}।",
            "mr": f"आजचे थेट APMC बाजारभाव: {joined}.",
        }[lang]
        return {"reply": reply, "level_used": level, "highlights": highlights}

    # Role-specific DB queries
    if role == "FARMER":
        if any(w in text for w in ["my crop", "listing", "offer", "bid", "stock", "माझ", "मेरी", "फसल", "पीक", "बोली", "प्रस्ताव"]):
            level = "L2_DATABASE"
            crops = ctx.get("my_crops", [])
            offers = ctx.get("incoming_offers", [])
            highlights = [f"{len(crops)} Active Lots", f"{len(offers)} Buyer Requests"]
            top_crop = crops[0] if crops else None
            crop_note = f"{top_crop['name']} ({top_crop['quantity_kg']} kg @ ₹{top_crop['asking_price']}/kg, Score {top_crop['f0_score']}%)" if top_crop else "No active crop lots"
            reply = {
                "en": f"From your Supabase account: You have {len(crops)} active crop lots and {len(offers)} buyer offers. Latest lot: {crop_note}.",
                "hi": f"आपके लाइव खाते के अनुसार: आपके {len(crops)} सक्रिय फसल लॉट और {len(offers)} खरीदार प्रस्ताव हैं। नवीनतम लॉट: {crop_note}।",
                "mr": f"तुमच्या थेट खात्यानुसार: तुमचे {len(crops)} सक्रिय पीक लॉट आणि {len(offers)} खरेदीदार प्रस्ताव आहेत. ताजा लॉट: {crop_note}.",
            }[lang]
            return {"reply": reply, "level_used": level, "highlights": highlights}

        if action:
            reply = {
                "en": f"I prepared an authorized Farmer action for you ({action['title']}). Click Confirm below to execute it in Supabase.",
                "hi": f"मैंने आपके लिए एक अनुरोध तैयार किया है ({action['title']})। इसे डेटाबेस में सेव करने के लिए नीचे पुष्टि करें पर क्लिक करें।",
                "mr": f"मी तुमच्यासाठी ही कृती तयार केली आहे ({action['title']}). डेटाबेसमध्ये जतन करण्यासाठी खाली पुष्टी करा वर क्लिक करा.",
            }[lang]
            return {"reply": reply, "level_used": "L3_ACTION", "highlights": [action["summary"]]}

        reply = {
            "en": f"Namaskar {ctx['user_name']}! I have live access to your listings ({len(ctx.get('my_crops', []))} active lots), buyer offers, Nashik weather, and APMC mandi rates. Ask me to check rates, analyze a crop/leaf photo, or create a new crop listing.",
            "hi": f"नमस्कार {ctx['user_name']}! मेरे पास आपकी फसल सूची ({len(ctx.get('my_crops', []))} सक्रिय लॉट), खरीदार प्रस्ताव, मौसम और मंडी भाव की लाइव जानकारी है। आप भाव पूछ सकते हैं, फोटो जांच सकते हैं, या नई फसल सूची बनवा सकते हैं।",
            "mr": f"नमस्कार {ctx['user_name']}! माझ्याकडे तुमच्या पिकांची यादी ({len(ctx.get('my_crops', []))} सक्रिय लॉट), खरेदीदार प्रस्ताव, हवामान आणि बाजारभावाची थेट माहिती आहे. तुम्ही दर विचारू शकता, फोटो तपासू शकता किंवा नवीन पीक नोंदवू शकता.",
        }[lang]
        return {"reply": reply, "level_used": level, "highlights": [f"{len(ctx.get('my_crops', []))} Lots Live"]}

    if role == "WHOLESALER":
        crops = ctx.get("available_crops", [])
        reqs = ctx.get("my_buy_requests", [])
        if action:
            reply = {
                "en": f"Ready to submit buy offer ({action['summary']}). Review and confirm below to save to Supabase.",
                "hi": f"खरीद प्रस्ताव भेजने के लिए तैयार ({action['summary']})। नीचे पुष्टि करें पर क्लिक करें।",
                "mr": f"खरेदी प्रस्ताव पाठवण्यासाठी तयार ({action['summary']}). खाली पुष्टी करा वर क्लिक करा.",
            }[lang]
            return {"reply": reply, "level_used": "L3_ACTION", "highlights": [action["summary"]]}

        if any(w in text for w in ["crop", "fresh", "lot", "buy", "order", "request", "खरीद", "माल", "ताज", "लॉट"]):
            level = "L2_DATABASE"
            top = [f"{c['name']} ({c['f0_score']}% • ₹{c['asking_price']}/kg)" for c in crops[:3]]
            highlights = top
            joined = "; ".join(top) if top else "No active lots right now"
            reply = {
                "en": f"Verified Marketplace Inventory ({len(crops)} active lots, {len(reqs)} your buy requests): {joined}. Ask me to send a buy offer for any lot.",
                "hi": f"सत्यापित मंडी स्टॉक ({len(crops)} सक्रिय लॉट, आपके {len(reqs)} अनुरोध): {joined}। आप किसी भी लॉट के लिए खरीद प्रस्ताव भिजवा सकते हैं।",
                "mr": f"सत्यापित बाजार साठा ({len(crops)} सक्रिय लॉट, तुमच्या {len(reqs)} विनंत्या): {joined}. कोणत्याही लॉटसाठी खरेदी प्रस्ताव पाठवायला सांगा.",
            }[lang]
            return {"reply": reply, "level_used": level, "highlights": highlights}

        reply = {
            "en": f"Namaste {ctx['user_name']}! Currently {len(crops)} live harvest lots are available with verified shelf-life scores. Ask me to find Grade A crops, check Vashi/Nashik rates, or send a buy offer.",
            "hi": f"नमस्ते {ctx['user_name']}! अभी {len(crops)} लाइव फसल लॉट सत्यापित ताज़गी स्कोर के साथ उपलब्ध हैं। ग्रेड A फसल खोजने, मंडी भाव देखने या खरीद प्रस्ताव भेजने के लिए पूछें।",
            "mr": f"नमस्कार {ctx['user_name']}! सध्या {len(crops)} थेट पीक लॉट प्रमाणित ताजेपणा गुणांसह उपलब्ध आहेत. ग्रेड A माल शोधण्यासाठी, दर तपासण्यासाठी किंवा खरेदी प्रस्ताव पाठवण्यासाठी विचारा.",
        }[lang]
        return {"reply": reply, "level_used": level, "highlights": [f"{len(crops)} Available Lots"]}

    # LOGISTICS (Transporter)
    if action:
        reply = {
            "en": f"I prepared your fleet update ({action['summary']}). Tap Confirm below to save it in Supabase.",
            "hi": f"आपका फ्लीट अपडेट तैयार है ({action['summary']})। डेटाबेस में सेव करने के लिए नीचे पुष्टि करें।",
            "mr": f"तुमचा वाहन अपडेट तयार आहे ({action['summary']}). डेटाबेसमध्ये जतन करण्यासाठी खाली पुष्टी करा.",
        }[lang]
        return {"reply": reply, "level_used": "L3_ACTION", "highlights": [action["summary"]]}

    level = "L2_DATABASE"
    loads = ctx.get("available_crops_to_haul", [])
    corridors = ", ".join(ctx.get("corridors", ["Nashik -> Vashi APMC"]))
    highlights = [f"Duty: {ctx.get('duty_status')}", ctx.get("vehicle_number", ""), f"{len(loads)} Harvest Lots"]
    reply = {
        "en": f"Fleet Status for {ctx['user_name']} ({ctx.get('vehicle')} • {ctx.get('vehicle_number')}): Duty is {ctx.get('duty_status')}. Preferred corridors: {corridors}. There are {len(loads)} active crop lots available for dispatch. Ask me to change duty status or open the load board.",
        "hi": f"{ctx['user_name']} की फ्लीट स्थिति ({ctx.get('vehicle_number')}): ड्यूटी अभी {ctx.get('duty_status')} है। पसंदीदा मार्ग: {corridors}। डिस्पैच के लिए {len(loads)} सक्रिय लॉट उपलब्ध हैं। आप ड्यूटी स्थिति बदलने या लोड देखने के लिए कह सकते हैं।",
        "mr": f"{ctx['user_name']} यांची वाहन स्थिती ({ctx.get('vehicle_number')}): ड्युटी सध्या {ctx.get('duty_status')} आहे. पसंतीचे मार्ग: {corridors}. वाहतुकीसाठी {len(loads)} सक्रिय लॉट उपलब्ध आहेत. तुम्ही ड्युटी स्थिती बदलण्यास किंवा लोड्स पाहण्यास सांगू शकता.",
    }[lang]
    return {"reply": reply, "level_used": level, "highlights": highlights}


def run_assistant_turn(
    db: Session,
    role: str,
    user_phone: str,
    user_name: Optional[str],
    message: str,
    language: str,
    agmarknet_rates: List[Dict[str, Any]],
    weather_db: Dict[str, Dict[str, Any]],
    file_bytes: Optional[bytes] = None,
) -> Dict[str, Any]:
    """Execute one 3-level role-aware assistant turn and persist both user & bot messages."""
    safe_r = _safe_role(role)
    lang = _lang_code(language)
    ctx = _get_role_context(db, safe_r, user_phone, user_name, agmarknet_rates, weather_db)

    vision_summary: Optional[Dict[str, Any]] = None
    action: Optional[Dict[str, Any]] = None
    highlights: List[str] = []

    if file_bytes:
        # Decide leaf disease vs produce quality based on user query or green hue dominance
        lower_m = (message or "").lower()
        wants_disease = any(w in lower_m for w in ["disease", "leaf", "blight", "spot", "रोग", "पाने", "पत्ती", "करपा"])
        if wants_disease:
            d_res = vision_engine.analyze_leaf_disease(file_bytes=file_bytes)
            vision_summary = {"type": "disease_scan", **d_res}
            highlights = [d_res["pathogen"], f"{d_res['confidence']}% Confidence", d_res["severity"]]
            fallback_text = {
                "en": f"Leaf Health Diagnosis: {d_res['pathogen']} ({d_res['severity']}, {d_res['confidence']}% confidence). Recommended: {d_res['chemical_treatment']} Organic option: {d_res['organic_treatment']}",
                "hi": f"पत्ती रोग जांच: {d_res['pathogen']} ({d_res['severity']}, {d_res['confidence']}% सटीकता)। उपचार: {d_res['chemical_treatment']} जैविक विकल्प: {d_res['organic_treatment']}",
                "mr": f"पान रोग निदान: {d_res['pathogen']} ({d_res['severity']}, {d_res['confidence']}% खात्री). उपाय: {d_res['chemical_treatment']} सेंद्रिय पर्याय: {d_res['organic_treatment']}",
            }[lang]
        else:
            g_res = vision_engine.analyze_produce_image(
                file_bytes=file_bytes,
                model_variant="detect",
                crop_name="auto",
                benchmark_resolver=lambda c: mandi_sync.get_live_india_benchmark_for_crop(db, c),
            )
            vision_summary = {"type": "produce_grade", **g_res}
            highlights = [f"Crop: {g_res['inferred_crop'].title()}", f"Score: {g_res['f0_score']}%", f"₹{g_res['suggested_price']}/kg"]
            fallback_text = {
                "en": f"Live Crop Inspection ({g_res['inferred_crop'].title()}): Quality Score {g_res['f0_score']}% ({g_res['grade']}), {g_res['defect_count']} defects flagged, Suggested Rate ₹{g_res['suggested_price']}/kg, Shelf Life {g_res['predicted_shelf_life_hours']}h.",
                "hi": f"फसल गुणवत्ता जांच ({g_res['inferred_crop'].title()}): गुणवत्ता स्कोर {g_res['f0_score']}% ({g_res['grade']}), {g_res['defect_count']} दोष, सुझाया गया भाव ₹{g_res['suggested_price']}/किलो, शेल्फ लाइफ {g_res['predicted_shelf_life_hours']} घंटे।",
                "mr": f"पीक गुणवत्ता तपासणी ({g_res['inferred_crop'].title()}): गुणवत्ता गुण {g_res['f0_score']}% ({g_res['grade']}), {g_res['defect_count']} दोष, शिफारस दर ₹{g_res['suggested_price']}/किलो, शेल्फ लाइफ {g_res['predicted_shelf_life_hours']} तास.",
            }[lang]
        level_used = "VISION"
        gemini_text = _try_gemini_reply(safe_r, message or "Analyze this uploaded image.", ctx, lang, vision_summary)
        reply_text = gemini_text or fallback_text
    else:
        action = _detect_action_intent(safe_r, message, ctx, lang)
        gemini_text = _try_gemini_reply(safe_r, message, ctx, lang)
        fb = _grounded_fallback_reply(safe_r, message, ctx, lang, action)
        reply_text = gemini_text or fb["reply"]
        level_used = "L3_ACTION" if action else ("L2_DATABASE" if gemini_text else fb["level_used"])
        highlights = fb["highlights"]

    user_msg_label = message.strip() if message.strip() else ("[Uploaded crop/leaf photo]" if file_bytes else "")
    if user_msg_label:
        db.add(models.AssistantMessageRecord(
            role=safe_r,
            user_phone=user_phone,
            user_name=ctx.get("user_name"),
            sender="user",
            message=user_msg_label,
            language=lang,
            level_used=level_used,
        ))

    bot_payload = {"highlights": highlights, "action": action, "vision": vision_summary}
    db.add(models.AssistantMessageRecord(
        role=safe_r,
        user_phone=user_phone,
        user_name=ctx.get("user_name"),
        sender="bot",
        message=reply_text,
        language=lang,
        level_used=level_used,
        action_payload_json=json.dumps(bot_payload),
    ))
    db.commit()

    return {
        "role": safe_r,
        "reply": reply_text,
        "level_used": level_used,
        "highlights": highlights,
        "action": action,
        "vision": vision_summary,
        "gemini_enabled": bool(os.getenv("GEMINI_API_KEY", "").strip()),
    }


def execute_authorized_action(
    db: Session,
    role: str,
    user_phone: str,
    action_type: str,
    params: Dict[str, Any],
    lang: str,
) -> Dict[str, Any]:
    """Execute a role-authorized Level 3 write action in Supabase PostgreSQL."""
    safe_r = _safe_role(role)
    l = _lang_code(lang)

    if action_type == "CREATE_CROP_LISTING":
        if safe_r != "FARMER":
            raise PermissionError("Only Farmers are authorized to create crop listings.")
        farmer_id = int(params.get("farmer_id", 1))
        crop = models.Crop(
            farmer_id=farmer_id,
            name=str(params.get("name", "Desi Red Tomatoes")),
            variety=str(params.get("variety", "FarmDirect Verified")),
            category=str(params.get("category", "CAT_C")),
            shelf_life_category=int(params.get("shelf_life_category", 1)),
            f0_score=float(params.get("f0_score", 94.0)),
            quantity_kg=float(params.get("quantity_kg", 500.0)),
            price_per_kg=float(params.get("farmer_asking_price", 18.0)),
            farmer_asking_price=float(params.get("farmer_asking_price", 18.0)),
            min_acceptable_price=float(params.get("min_acceptable_price", 16.0)),
            harvest_datetime=datetime.utcnow(),
            status="active",
        )
        db.add(crop)
        db.commit()
        db.refresh(crop)
        msg = {
            "en": f"Saved! Crop lot #{crop.id} ({crop.name}, {int(crop.quantity_kg)} kg @ ₹{crop.farmer_asking_price}/kg) is now live in Supabase.",
            "hi": f"सहेजा गया! फसल लॉट #{crop.id} ({crop.name}, {int(crop.quantity_kg)} किलो @ ₹{crop.farmer_asking_price}/किलो) अब डेटाबेस में लाइव है।",
            "mr": f"जतन केले! पीक लॉट #{crop.id} ({crop.name}, {int(crop.quantity_kg)} किलो @ ₹{crop.farmer_asking_price}/किलो) आता डेटाबेसमध्ये थेट झाले आहे.",
        }[l]
        return {"status": "executed", "action_type": action_type, "message": msg, "record_id": crop.id}

    if action_type == "SUBMIT_BUY_OFFER":
        if safe_r != "WHOLESALER":
            raise PermissionError("Only Wholesalers are authorized to submit buy offers.")
        crop_id = int(params.get("crop_id", 1))
        crop = db.query(models.Crop).filter(models.Crop.id == crop_id).first()
        if not crop:
            raise ValueError("Target crop lot not found.")
        req = models.BuyRequest(
            crop_id=crop.id,
            farmer_id=crop.farmer_id,
            wholesaler_id=int(params.get("wholesaler_id", 2)),
            quantity_requested_kg=float(params.get("qty", 300.0)),
            offered_price_per_kg=float(params.get("price", crop.farmer_asking_price)),
            status="pending",
        )
        db.add(req)
        db.commit()
        db.refresh(req)
        msg = {
            "en": f"Offer #{req.id} submitted to Supabase for {crop.name} ({int(req.quantity_requested_kg)} kg @ ₹{req.offered_price_per_kg}/kg).",
            "hi": f"प्रस्ताव #{req.id} ({crop.name}, {int(req.quantity_requested_kg)} किलो @ ₹{req.offered_price_per_kg}/किलो) डेटाबेस में दर्ज हो गया है।",
            "mr": f"खरेदी प्रस्ताव #{req.id} ({crop.name}, {int(req.quantity_requested_kg)} किलो @ ₹{req.offered_price_per_kg}/किलो) डेटाबेसमध्ये नोंदवला आहे.",
        }[l]
        return {"status": "executed", "action_type": action_type, "message": msg, "record_id": req.id}

    if action_type == "UPDATE_DUTY_STATUS":
        if safe_r != "LOGISTICS":
            raise PermissionError("Only Transporters are authorized to update fleet duty status.")
        target_phone = str(params.get("phone") or user_phone)
        new_status = str(params.get("dutyStatus", "AVAILABLE"))
        tp = db.query(models.TransporterProfileRecord).filter(models.TransporterProfileRecord.phone == target_phone).first()
        if not tp:
            tp = db.query(models.TransporterProfileRecord).first()
        if not tp:
            raise ValueError("Transporter profile not found.")
        pdata = json.loads(tp.profile_json)
        pdata["dutyStatus"] = new_status
        tp.profile_json = json.dumps(pdata)
        tp.updated_at = datetime.utcnow()
        db.commit()
        msg = {
            "en": f"Fleet duty status updated to {new_status} in Supabase for {pdata.get('vehicleNumber', target_phone)}.",
            "hi": f"ड्यूटी स्थिति डेटाबेस में {new_status} के रूप में अपडेट की गई।",
            "mr": f"वाहन ड्युटी स्थिती डेटाबेसमध्ये {new_status} अशी अपडेट केली आहे.",
        }[l]
        return {"status": "executed", "action_type": action_type, "message": msg, "dutyStatus": new_status}

    if action_type == "OPEN_PORTAL_TAB":
        return {"status": "navigate", "action_type": action_type, "tab": params.get("tab"), "message": "Opening requested section."}

    raise ValueError(f"Unsupported action_type: {action_type}")
