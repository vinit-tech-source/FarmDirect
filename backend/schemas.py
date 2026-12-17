from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class SendOTP(BaseModel):
    phone: str
    role: str

class VerifyOTP(BaseModel):
    phone: str
    otp: str
    role: str

class AuthSignupRequest(BaseModel):
    name: str
    phone: str
    password: str
    role: str = "FARMER"
    location: Optional[str] = "Maharashtra"

class AuthLoginRequest(BaseModel):
    username: str
    password: str
    role: Optional[str] = None

class CropCreate(BaseModel):
    name: str
    variety: Optional[str] = None
    category: str
    shelf_life_category: int
    f0_score: float
    quantity_kg: float
    harvest_datetime: str
    farmer_asking_price: float
    min_acceptable_price: float
    image_url: Optional[str] = None
    grade: Optional[str] = None

class CropResponse(CropCreate):
    id: str
    freshness_score: float
    condition: str
    suggested_price: Optional[float] = None
    distance_km: Optional[float] = None

class ChatMessageCreate(BaseModel):
    receiver_id: int
    crop_id: Optional[int] = None
    message: str

class ChatMessageResponse(BaseModel):
    id: int
    sender_id: int
    receiver_id: int
    crop_id: Optional[int] = None
    message: str
    created_at: datetime
    
    class Config:
        orm_mode = True

class EscrowCreate(BaseModel):
    buy_request_id: int
    total_freight_cost: float

class WeatherResponse(BaseModel):
    city: str
    state: str
    temperature_c: float
    feels_like_c: float
    condition: str
    humidity_percent: int
    wind_speed_kmh: float
    precipitation_chance: int
    uv_index: int
    transit_decay_risk: str
    advisory: str
    forecast_3day: List[dict]

class CropRecommendationRequest(BaseModel):
    season: str
    soil_type: str
    water_availability: str
    land_acres: float = 5.0

class CropRecommendationItem(BaseModel):
    name: str
    marathi_name: str
    hindi_name: str
    variety: str
    category: str
    match_score: int
    duration_days: int
    yield_per_acre_quintals: float
    direct_price_per_kg: float
    mandi_price_per_kg: float
    estimated_net_profit: float
    boundary_companion_crop: str
    why_suited: str

class FertilizerRequest(BaseModel):
    crop: str = "Tomato"
    acres: float = 5.0
    growth_stage: str = "Basal"
    soil_deficiency: str = "Normal"

class FertilizerResponse(BaseModel):
    crop: str
    acres: float
    growth_stage: str
    pure_n_kg: float
    pure_p_kg: float
    pure_k_kg: float
    urea_bags_45kg: int
    dap_bags_50kg: int
    mop_bags_50kg: int
    fym_tons: float
    bio_fertilizers: List[str]
    stage_advice: str

class BoundaryCropItem(BaseModel):
    name: str
    marathi_name: str
    hindi_name: str
    role: str
    role_label: str
    target_pest: str
    planting_ratio: str
    extra_income_per_acre: float
    agronomic_benefit: str

class BoundaryCroppingResponse(BaseModel):
    main_crop: str
    boundary_crops: List[BoundaryCropItem]
    total_extra_income_per_acre: float

class DiseasePredictionResponse(BaseModel):
    pathogen: str
    scientific_name: str
    severity: str
    confidence: float
    symptoms: List[str]
    chemical_treatment: str
    organic_treatment: str
    prevention_tip: str
    metrics: Optional[dict] = None

class MultiModelGradeResponse(BaseModel):
    model_variant: str
    f0_score: float
    grade: str
    defects_detected: List[str]
    defect_count: int
    mask_area_ratio: float
    color_ripeness_score: float
    suggested_price: float
    latency_ms: float
    inferred_crop: Optional[str] = None
    category: Optional[str] = None
    defect_area_pct: Optional[float] = None
    mask_bbox: Optional[dict] = None
    color_breakdown: Optional[dict] = None
    detection_boxes: Optional[List[dict]] = None
    predicted_shelf_life_hours: Optional[int] = None
    live_india_benchmark: Optional[dict] = None
    image_dimensions: Optional[str] = None
    inspection_id: Optional[int] = None

class PhysicalMarketItem(BaseModel):
    id: str
    name: str
    type: str
    type_label: str
    distance_km: float
    transit_minutes: int
    address: str
    accepted_commodities: List[str]
    current_spot_price: float
    payment_term: str
    driver_tempo_available: bool
    tempo_fare: float

class NearbyMarketsResponse(BaseModel):
    total_markets: int
    markets: List[PhysicalMarketItem]

class MitigationDecisionRequest(BaseModel):
    crop_name: str = "Tomato"
    f0_score: float = 75.0
    category: str = "CAT_C"
    hours_since_harvest: float = 38.0
    status: str = "active"

class MitigationDecisionResponse(BaseModel):
    requires_fallback: bool
    reason: str
    recommended_action: str
    eligible_local_markets: int

class TransporterProfilePayload(BaseModel):
    id: str
    fullName: str
    agencyName: str
    phone: str
    altPhone: Optional[str] = ""
    baseLocation: str
    experienceYears: int = 5
    bio: Optional[str] = ""
    languages: List[str] = ["Marathi", "Hindi"]
    dutyStatus: str = "AVAILABLE"
    rating: float = 4.9
    completedTrips: int = 24
    onTimeRate: float = 99.2
    spoilageClaims: int = 0
    vehicleCategory: str
    vehicleModel: str
    vehicleNumber: str
    maxPayloadKg: float = 1500
    bodyType: str = "Tarpaulin & Ventilated Rack"
    ais140GpsId: Optional[str] = ""
    ratePerKm: float = 24.0
    minTripFareRs: float = 450.0
    helperAvailable: bool = True
    licenseNumber: str
    licenseExpiry: Optional[str] = ""
    permitType: str = "STATE_MH"
    insurancePolicyNo: Optional[str] = ""
    insuranceValidTill: Optional[str] = ""
    aadhaarLast4: Optional[str] = ""

class AssistantActionExecuteRequest(BaseModel):
    role: str
    user_phone: str
    user_name: Optional[str] = None
    action_type: str
    params: dict = {}
    language: str = "en"
    pucValid: bool = True
    preferredCorridors: List[str] = []
    maxRangeKm: float = 250
    acceptedCategories: List[str] = ["CAT_A", "CAT_B", "CAT_C"]
    bankName: Optional[str] = ""
    accountHolder: Optional[str] = ""
    accountNumberMasked: Optional[str] = ""
    ifscCode: Optional[str] = ""
    upiId: Optional[str] = ""
    kycVerified: bool = True
