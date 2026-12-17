export type CropCategory = 'CAT_A' | 'CAT_B' | 'CAT_C';

export type ConditionBadge = 'OPTIMAL' | 'GOOD' | 'MODERATE_RISK' | 'HIGH_RISK' | 'CRITICAL';

export type QualityGrade = 'Grade A (Premium)' | 'Grade B (Standard)' | 'Grade C (Processing)';

export type LogisticsModel = 'MODEL_1_PORTER' | 'MODEL_2_LOCAL' | 'MODEL_3_FLEET';

export interface CropListing {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerLocation: string;
  distanceKm: number;
  title: string;
  variety: string;
  category: CropCategory;
  stockKg: number;
  askingPricePerKg: number;
  mandiBenchmarkPrice: number;
  aiSuggestedPrice: number;
  harvestTimestamp: string; // ISO string or human formatted
  initialQualityF0: number; // 0 to 100
  currentFreshnessScore: number; // 0 to 100
  predictedShelfLifeHours: number;
  conditionLabel: ConditionBadge;
  grade: QualityGrade;
  imageUrl: string;
  views: number;
  activeRequests: number;
}

export interface UserProfile {
  id: string;
  name: string;
  role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
  businessName: string;
  location: string;
  rating: number;
  verified: boolean;
  phoneMasked: string;
  phoneReal: string;
}

export interface TransporterProfile {
  id: string;
  fullName: string;
  agencyName: string;
  phone: string;
  altPhone: string;
  baseLocation: string;
  experienceYears: number;
  bio: string;
  languages: string[];
  dutyStatus: 'AVAILABLE' | 'ON_TRIP' | 'OFFLINE';
  rating: number;
  completedTrips: number;
  onTimeRate: number;
  spoilageClaims: number;
  // Vehicle details
  vehicleCategory: string;
  vehicleModel: string;
  vehicleNumber: string;
  maxPayloadKg: number;
  bodyType: string;
  ais140GpsId: string;
  ratePerKm: number;
  minTripFareRs: number;
  helperAvailable: boolean;
  // Compliance & KYC
  licenseNumber: string;
  licenseExpiry: string;
  permitType: 'STATE_MH' | 'NATIONAL_ALL_INDIA';
  insurancePolicyNo: string;
  insuranceValidTill: string;
  aadhaarLast4: string;
  pucValid: boolean;
  // Corridors & Cargo
  preferredCorridors: string[];
  maxRangeKm: number;
  acceptedCategories: CropCategory[];
  // Escrow Payout Bank / UPI
  bankName: string;
  accountHolder: string;
  accountNumberMasked: string;
  ifscCode: string;
  upiId: string;
  kycVerified: boolean;
}

export interface TransportLoadJob {
  id: string;
  tripCode: string;
  cropTitle: string;
  category: CropCategory;
  weightKg: number;
  farmerName: string;
  farmerPhoneMasked: string;
  origin: string;
  wholesalerName: string;
  destination: string;
  distanceKm: number;
  estimatedHours: number;
  shelfLifeHours: number;
  totalFreightRs: number;
  farmerShareRs: number;
  wholesalerShareRs: number;
  upfrontAdvanceRs: number;
  urgency: 'URGENT_PERISHABLE' | 'STANDARD' | 'BULK_FTL';
  status: 'AVAILABLE' | 'ASSIGNED' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED';
  pickupWindow: string;
  progressPercent: number;
  currentCheckpoint?: string;
  speedKmh?: number;
  cargoTempC?: number;
}

export interface TransportOption {
  id: string;
  model: LogisticsModel;
  name: string;
  vehicleType: string;
  driverContact: string;
  costPerKm: number;
  totalDistanceKm: number;
  totalCostRs: number;
  farmerShareRs: number;
  wholesalerShareRs: number;
  gpsAvailable: boolean;
  description: string;
}

export interface ChatMessage {
  id: string;
  senderName: string;
  senderRole: 'FARMER' | 'WHOLESALER' | 'SYSTEM';
  text: string;
  timestamp: string;
}

export interface BuyOrderRequest {
  id: string;
  listingId: string;
  listingTitle: string;
  wholesalerName: string;
  wholesalerLocation: string;
  distanceKm: number;
  requestedQuantityKg: number;
  offeredPricePerKg: number;
  totalCropValueRs: number;
  selectedTransport: TransportOption;
  status: 'PENDING' | 'NEGOTIATING' | 'CONFIRMED' | 'IN_TRANSIT' | 'DELIVERED';
}
