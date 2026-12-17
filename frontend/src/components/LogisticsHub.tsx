import React, { useState, useEffect, useRef } from 'react';
import { 
  Sprout, Truck, ShieldCheck, Clock, PhoneCall, ArrowRight, 
  CheckCircle2, Search, PlusCircle, Star, MapPin, Navigation, 
  ExternalLink, Layers, Box, DollarSign, Package, AlertTriangle,
  Radio, FileText, Check, ChevronRight
} from 'lucide-react';
import { LiveTransportMap } from './LiveTransportMap';
import { AiShelfLifeRouting } from './AiShelfLifeRouting';
import { useAppText } from '../locales/useAppText';

interface LogisticsHubProps {
  onNavigateToRole?: (view: 'LANDING' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX') => void;
  isEmbedded?: boolean;
  role?: 'FARMER' | 'WHOLESALER';
}

export type CarrierCategory = 'ALL' | 'MINI_TRUCKS' | 'HYPERLOCAL' | 'LONG_HAUL_FTL';

export interface TransportPlatform {
  id: string;
  name: string;
  category: 'MINI_TRUCKS' | 'HYPERLOCAL' | 'LONG_HAUL_FTL';
  categoryLabel: string;
  tagline: string;
  fleetTypes: string[];
  capacityRange: string;
  idealFor: string;
  pricingModel: string;
  etaWindow: string;
  features: string[];
  externalUrl: string;
  isTopChoice?: boolean;
}

export const TRANSPORT_PLATFORMS: TransportPlatform[] = [
  // 1. On-Demand Mini-Trucks & Intracity Logistics
  {
    id: 'porter',
    name: 'Porter',
    category: 'MINI_TRUCKS',
    categoryLabel: 'Intracity Mini-Truck',
    tagline: 'Leading on-demand mini-truck aggregator for farm-to-mandi runs',
    fleetTypes: ['Tata Ace (Chota Hathi)', '8ft Pickup', '3-Wheeler Commercial', 'Bolero Maxi'],
    capacityRange: '500 kg – 1.7 Tons',
    idealFor: 'Daily farm-gate harvest pickup to district APMC yards (<100 km)',
    pricingModel: 'Base ₹250 + ₹22-26/km',
    etaWindow: 'Arrival at farm gate in <25 mins',
    features: ['Live GPS Tracking', 'Direct Driver Telephony', 'In-App Digital POD'],
    externalUrl: 'https://porter.in',
    isTopChoice: true
  },
  {
    id: 'mover',
    name: 'MOVER',
    category: 'MINI_TRUCKS',
    categoryLabel: 'Intracity Mini-Truck',
    tagline: 'Top direct competitor for mini-truck aggregation with helper labor options',
    fleetTypes: ['2-Wheelers', '3-Wheelers', 'Tata Ace', '14-ft Commercial Trucks'],
    capacityRange: '500 kg – 4 Tons',
    idealFor: 'Medium farm produce batches requiring crate loading/unloading helpers',
    pricingModel: 'Standard per-km + helper addon',
    etaWindow: 'Pickup in 30 mins',
    features: ['Integrated Helper Labor', 'Live GPS Tracking', 'Flexible Multi-Axle Options'],
    externalUrl: 'https://mover.com'
  },
  {
    id: 'letstransport',
    name: 'LetsTransport',
    category: 'MINI_TRUCKS',
    categoryLabel: 'Intracity Logistics',
    tagline: 'Enterprise & SME-focused light/medium commercial logistics network',
    fleetTypes: ['Tata 407', 'Mahindra Bolero', 'Eicher 14ft'],
    capacityRange: '1.5 – 5 Tons',
    idealFor: 'Scheduled recurring intra-city wholesale distribution & APMC transfers',
    pricingModel: 'Contracted & on-demand rates',
    etaWindow: 'Scheduled slot booking',
    features: ['Dedicated Route Optimization', 'Verified Commercial Drivers', 'FASTag Ready'],
    externalUrl: 'https://letstransport.in'
  },
  {
    id: 'lalamove',
    name: 'Lalamove',
    category: 'MINI_TRUCKS',
    categoryLabel: 'Intracity On-Demand',
    tagline: 'Global on-demand logistics with multi-stop delivery routes and transparent pricing',
    fleetTypes: ['Three-Wheelers', 'Flatbed Pickups', 'Mini Trucks'],
    capacityRange: '300 kg – 2 Tons',
    idealFor: 'Splitting one harvest lot into multiple urban retail buyer drops',
    pricingModel: 'Transparent upfront meter pricing',
    etaWindow: 'Immediate dispatch (<20 mins)',
    features: ['Multi-Stop Route Planning', 'Real-time Driver Chat', 'Instant Invoice'],
    externalUrl: 'https://lalamove.com'
  },
  {
    id: 'blowhorn',
    name: 'Blowhorn',
    category: 'MINI_TRUCKS',
    categoryLabel: 'Intracity Fulfillment',
    tagline: 'Intra-city fulfillment network specializing in fast last-mile delivery',
    fleetTypes: ['Tata Ace', 'Mahindra Loadking', 'Electric Commercial Mini'],
    capacityRange: '750 kg – 2 Tons',
    idealFor: 'Direct delivery to urban supermarkets and cloud processing hubs',
    pricingModel: 'Per-trip & hourly package',
    etaWindow: 'Same-day turnaround',
    features: ['Cold-chain Insulated Options', 'Micro-warehouse Drops', 'Clean Fuel Fleets'],
    externalUrl: 'https://blowhorn.com'
  },

  // 2. Same-Day Hyperlocal & Parcel Couriers (Under 20 kg / Express Quality Samples)
  {
    id: 'borzo',
    name: 'Borzo (formerly Wefast)',
    category: 'HYPERLOCAL',
    categoryLabel: 'Express Hyperlocal Courier',
    tagline: 'Guaranteed package pickup in <20 min and delivery in <90 min',
    fleetTypes: ['Two-Wheeler Bike Fleet', 'Express Electric Scooters'],
    capacityRange: 'Up to 20 kg',
    idealFor: 'Sending fresh crop test samples to NABL-accredited APMC labs for Brix/purity certification',
    pricingModel: 'Starting from ₹45 flat + distance',
    etaWindow: 'Delivery within 60–90 mins',
    features: ['Under 20 Min Pickup', 'Live SMS Tracking Link', 'Zero Paperwork'],
    externalUrl: 'https://borzodelivery.com/in',
    isTopChoice: true
  },
  {
    id: 'dunzo',
    name: 'Dunzo',
    category: 'HYPERLOCAL',
    categoryLabel: 'Hyperlocal Courier',
    tagline: 'Popular point-to-point courier backed by Reliance & Google',
    fleetTypes: ['Hyperlocal Bike Couriers'],
    capacityRange: 'Up to 15 kg',
    idealFor: 'Quick transport of high-value seeds, soil test kits, and urgent tractor spare parts',
    pricingModel: 'Per-km point-to-point',
    etaWindow: 'Delivery in 30–45 mins',
    features: ['Live Google Maps Rider Tracking', 'OTP Delivery Verification', '24x7 Support'],
    externalUrl: 'https://dunzo.com'
  },
  {
    id: 'shadowfax',
    name: 'Shadowfax',
    category: 'HYPERLOCAL',
    categoryLabel: 'Hyperlocal & Express',
    tagline: 'Massive logistics player handling express hyperlocal and last-mile networks',
    fleetTypes: ['Bike Couriers', '3-Wheeler Parcel Vans'],
    capacityRange: 'Up to 30 kg',
    idealFor: 'Direct dispatch of packed organic samples and exotic produce cartons to retail chains',
    pricingModel: 'Volume-tiered merchant rates',
    etaWindow: 'Same-day express slot',
    features: ['National Reach (2500+ Cities)', 'Integrated Reverse Logistics', 'Barcode Scanning'],
    externalUrl: 'https://shadowfax.in'
  },

  // 3. Long-Haul, Market Trucks & Full Truckload (FTL)
  {
    id: 'vahak',
    name: 'Vahak',
    category: 'LONG_HAUL_FTL',
    categoryLabel: 'Intercity FTL Marketplace',
    tagline: 'Open live transport marketplace connecting shippers directly to truck operators',
    fleetTypes: ['14ft to 32ft Containers', '10-Wheelers', 'Multi-Axle Trailers'],
    capacityRange: '5 – 35 Tons',
    idealFor: 'Intercity bulk agricultural freight (e.g. Nashik to Delhi / Surat APMC corridors)',
    pricingModel: 'Post-and-Bid (Transporters submit competing bids)',
    etaWindow: 'Quotes within 15 mins',
    features: ['Zero Commission Bidding', 'Direct Transporter Negotiation', 'PAN India Network'],
    externalUrl: 'https://vahak.in',
    isTopChoice: true
  },
  {
    id: 'wheelseye',
    name: 'WheelsEye',
    category: 'LONG_HAUL_FTL',
    categoryLabel: 'Full Truckload (FTL)',
    tagline: 'Commercial FTL booking with instant market rates and 30-min vehicle confirmation',
    fleetTypes: ['Open Body Trucks', 'Closed Containers', 'Taurus Multi-Axle'],
    capacityRange: '7 – 25 Tons',
    idealFor: 'Grain, Onion & Potato bulk harvest shipments with mandatory cargo insurance',
    pricingModel: 'Instant algorithm-calculated market rates',
    etaWindow: 'Truck confirmed in <30 mins',
    features: ['Included Heavy Cargo Transit Insurance', 'AIS-140 GPS Standard', 'Dedicated Trip Manager'],
    externalUrl: 'https://wheelseye.com'
  },
  {
    id: 'blackbuck',
    name: 'BlackBuck',
    category: 'LONG_HAUL_FTL',
    categoryLabel: 'National Freight Network',
    tagline: 'India’s largest network of fleet operators and long-haul commercial trucks',
    fleetTypes: ['16 to 32-ft Multi-Axle Containers', '20-Ton Trailers', 'Reefer Containers'],
    capacityRange: '10 – 40 Tons',
    idealFor: 'National multi-state corridor transport (Maharashtra ➔ North / South India)',
    pricingModel: 'Institutional verified contract rates',
    etaWindow: 'Guaranteed dispatch within 2 hours',
    features: ['Over 1.2M Trucks Connected', 'Automated FASTag & Fuel Cards', 'End-to-End Escrow'],
    externalUrl: 'https://blackbuck.com'
  }
];

export const LogisticsHub: React.FC<LogisticsHubProps> = ({
  onNavigateToRole,
  isEmbedded = false
}) => {
  const { L } = useAppText();
  const [activeTab, setActiveTab] = useState<'TRACKING' | 'PLATFORMS' | 'BOOK'>('TRACKING');
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollParent = rootRef.current?.closest('.overflow-y-auto');
    if (scrollParent) scrollParent.scrollTo({ top: 0, behavior: 'auto' });
    window.scrollTo(0, 0);
  }, [activeTab]);
  const [platformCategory, setPlatformCategory] = useState<CarrierCategory>('ALL');
  const [expandedMap, setExpandedMap] = useState<string | null>('TR-8492');

  // Booking Calculator State
  const [bookPickup, setBookPickup] = useState('Pimpalgaon Baswant, Nashik');
  const [bookDestination, setBookDestination] = useState('Vashi APMC Market, Navi Mumbai');
  const [bookDistanceKm, setBookDistanceKm] = useState(160);
  const [bookWeightKg, setBookWeightKg] = useState(500);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Compute freight estimates
  const ratePerKm = bookWeightKg <= 20 ? 8 : bookWeightKg <= 1500 ? 25 : bookWeightKg <= 5000 ? 40 : 65;
  const estimatedFreightTotal = bookDistanceKm * ratePerKm;
  const farmerShare50 = Math.round(estimatedFreightTotal / 2);
  const wholesalerShare50 = Math.round(estimatedFreightTotal / 2);

  const getRecommendedPlatform = () => {
    if (bookWeightKg <= 20) return 'Borzo or Dunzo (Hyperlocal Courier)';
    if (bookWeightKg <= 1500) return 'Porter or MOVER (Tata Ace / Bolero Pickup)';
    if (bookWeightKg <= 5000) return 'LetsTransport or Blowhorn (14-ft Truck)';
    return 'Vahak or WheelsEye (Full Truckload FTL)';
  };

  const filteredPlatforms = platformCategory === 'ALL'
    ? TRANSPORT_PLATFORMS
    : TRANSPORT_PLATFORMS.filter(p => p.category === platformCategory);

  return (
    <div ref={rootRef} className="space-y-6 animate-fade-in pb-12 font-sans text-slate-900">
      
      {/* 1. Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shrink-0 shadow-sm">
            <Truck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {L('Logistics & Transport Command Center')}
              </h2>
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                {L('AIS-140 GPS & 50/50 Escrow')}
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Integrated multi-carrier transport network connecting farm-gate produce with verified intracity aggregators, parcel couriers, and national FTL operators
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#16532b]" />
          <span>{L('50/50 Equal Freight Split Protected')}</span>
        </div>
      </div>

      {/* 2. Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center shrink-0">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 font-mono">{L('2 Active')}</div>
            <p className="text-xs font-bold text-slate-500">{L('Live Highway Runs')}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 font-mono">{L('11 Networks')}</div>
            <p className="text-xs font-bold text-slate-500">{L('Porter, Vahak, Borzo & More')}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 font-mono">{L('50 / 50 Split')}</div>
            <p className="text-xs font-bold text-slate-500">{L('Zero Farmer Upfront Out-of-Pocket')}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 font-mono">&lt;25 mins</div>
            <p className="text-xs font-bold text-slate-500">{L('Average Farm-Gate Pickup')}</p>
          </div>
        </div>
      </div>

      {/* 3. Main Navigation Tabs */}
      <div className="flex items-center gap-2.5 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('TRACKING')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all border cursor-pointer ${
            activeTab === 'TRACKING'
              ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Navigation className="w-4 h-4 text-emerald-300" />
          <span>{L('Active In-Transit Telematics (2 Trips)')}</span>
        </button>

        <button
          onClick={() => setActiveTab('PLATFORMS')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all border cursor-pointer ${
            activeTab === 'PLATFORMS'
              ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{L('Multi-Carrier Fleet Directory (Porter, Vahak, Borzo...)')}</span>
        </button>

        <button
          onClick={() => setActiveTab('BOOK')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all border cursor-pointer ${
            activeTab === 'BOOK'
              ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>{L('Instant Freight Estimator & Escrow Booking')}</span>
        </button>
      </div>

      {/* TAB 1: ACTIVE IN-TRANSIT TELEMATICS & GOOGLE MAPS */}
      {activeTab === 'TRACKING' && (
        <div className="space-y-6">
          
          {/* Trip 1: Nashik to Vashi APMC */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                  On Schedule (80% Completed)
                </span>
                <h3 className="text-lg font-black text-slate-900">Trip #TR-8492</h3>
                <span className="text-xs text-slate-500 font-mono">· Tata Ace / Bolero via Porter Network</span>
              </div>

              {/* REAL GOOGLE MAPS BUTTON */}
              <div className="flex items-center gap-3">
                <a
                  href="https://www.google.com/maps/dir/?api=1&origin=Pimpalgaon+Baswant+Nashik&destination=Vashi+APMC+Market+Navi+Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#16532b] hover:bg-green-800 text-white font-black text-xs transition-colors shadow-xs cursor-pointer"
                  title="Open live road navigation in Google Maps"
                >
                  <Navigation className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Open Route in Google Maps</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              </div>
            </div>

            {/* Route Milestones Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                <span className="flex items-center gap-1 text-slate-900">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" /> Nashik Farm Gate (Pimpalgaon)
                </span>
                <span className="text-orange-700 font-mono text-[11px] bg-orange-50 px-2.5 py-0.5 rounded border border-orange-200">
                  Current: Thane Bypass (KM 128 / 160)
                </span>
                <span className="flex items-center gap-1 text-slate-900">
                  <MapPin className="w-3.5 h-3.5 text-blue-700" /> Mumbai Vashi APMC Terminal
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-emerald-600 to-[#ea580c] h-full rounded-full" style={{ width: '80%' }}></div>
              </div>
              <div className="flex justify-between items-center text-[11px] text-slate-500 font-mono font-medium">
                <span>Departed 08:00 AM</span>
                <span>Speed: 44 km/h · Fastag Kasara Paid</span>
                <span className="font-bold text-slate-900">ETA: Today, 4:30 PM (In 42 mins)</span>
              </div>
            </div>

            {/* Trip Specs Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Cargo</span>
                <span className="font-black text-slate-900">500 kg Desi Red Tomatoes</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Driver</span>
                <span className="font-black text-slate-900">Santosh Gite (MH-15-HG-9090)</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Escrow Freight</span>
                <span className="font-black text-emerald-700">₹4,000 (50/50 Split Applied)</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Wholesaler</span>
                <span className="font-black text-slate-900">Amit Agarwal (Vashi)</span>
              </div>
            </div>

            {/* Expandable Telematics Map */}
            <div className="pt-2">
              <button
                onClick={() => setExpandedMap(expandedMap === 'TR-8492' ? null : 'TR-8492')}
                className="text-xs font-black text-[#16532b] hover:underline flex items-center gap-1.5 cursor-pointer"
              >
                <span>{expandedMap === 'TR-8492' ? '▼ Hide Detailed AIS-140 Map' : '▶ Show Detailed AIS-140 Live Route Telematics & e-Way Bill'}</span>
              </button>

              {expandedMap === 'TR-8492' && (
                <div className="space-y-4 pt-3">
                  <AiShelfLifeRouting 
                    farmerLocation="Nashik Farm (Dindori)"
                    wholesalerLocation="Mumbai Vashi APMC Terminal"
                    distanceKm={160}
                    predictedShelfLifeHours={48}
                  />
                  <LiveTransportMap
                    farmerLocation="Nashik Farm (Dindori Gate)"
                    wholesalerLocation="Mumbai Vashi APMC Terminal"
                    distanceKm={160}
                    farmerShareRs={2000}
                    wholesalerShareRs={2000}
                    tripId="TR-8492"
                    driverName="Santosh Gite"
                    vehicleNumber="MH-15-HG-9090"
                    vehicleModel="Mahindra Bolero Pickup (1.5 Ton)"
                    cargoDescription="500 kg Desi Red Tomatoes (Fresh Grade A)"
                    currentSpeed={44}
                    cargoTemp={14.8}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Trip 2: Pune to Satara */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-700" />
                  Traffic at Shirwal (+30m)
                </span>
                <h3 className="text-lg font-black text-slate-900">Trip #TR-8411</h3>
                <span className="text-xs text-slate-500 font-mono">· Tata 407 Commercial via LetsTransport</span>
              </div>

              {/* REAL GOOGLE MAPS BUTTON */}
              <div className="flex items-center gap-3">
                <a
                  href="https://www.google.com/maps/dir/?api=1&origin=Hadapsar+Pune&destination=Satara+APMC+Market+Yard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#16532b] hover:bg-green-800 text-white font-black text-xs transition-colors shadow-xs cursor-pointer"
                  title="Open live road navigation in Google Maps"
                >
                  <Navigation className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Open Route in Google Maps</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              </div>
            </div>

            {/* Route Progress */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                <span className="text-slate-900">Pune Warehouse (Hadapsar)</span>
                <span className="text-amber-800 font-mono text-[11px] bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                  Current: Shirwal Toll Plaza (KM 42 / 120)
                </span>
                <span className="text-slate-900">Satara APMC Market Yard</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: '35%' }}></div>
              </div>
              <div className="flex justify-between items-center text-[11px] text-slate-500 font-mono font-medium">
                <span>Departed 02:00 PM</span>
                <span>Speed: 38 km/h · Cargo: 20 Quintal Red Onions</span>
                <span className="font-bold text-slate-900">Revised ETA: Today, 8:15 PM</span>
              </div>
            </div>

            {/* Trip Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Cargo</span>
                <span className="font-black text-slate-900">20 Quintals (2 Ton) Onions</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Driver</span>
                <span className="font-black text-slate-900">Rahul Jadhav (MH-12-PQ-4521)</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Escrow Freight</span>
                <span className="font-black text-emerald-700">₹3,600 (50/50 Split)</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Wholesaler</span>
                <span className="font-black text-slate-900">Suresh Traders (Satara)</span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: MULTI-CARRIER FLEET DIRECTORY (USER'S EXACT 3 CATEGORIES) */}
      {activeTab === 'PLATFORMS' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <span>🚚</span> Integrated Indian Logistics Ecosystem
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                On-demand mini-trucks, hyperlocal parcel couriers, and national full-truckload (FTL) networks configured for 50/50 digital escrow
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 text-xs font-bold overflow-x-auto no-scrollbar">
              <button
                onClick={() => setPlatformCategory('ALL')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  platformCategory === 'ALL' ? 'bg-[#16532b] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {L('All Carriers (11)')}
              </button>
              <button
                onClick={() => setPlatformCategory('MINI_TRUCKS')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  platformCategory === 'MINI_TRUCKS' ? 'bg-[#16532b] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {L('1. Intracity Mini-Trucks (5)')}
              </button>
              <button
                onClick={() => setPlatformCategory('HYPERLOCAL')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  platformCategory === 'HYPERLOCAL' ? 'bg-[#16532b] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {L('2. Hyperlocal Couriers (3)')}
              </button>
              <button
                onClick={() => setPlatformCategory('LONG_HAUL_FTL')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  platformCategory === 'LONG_HAUL_FTL' ? 'bg-[#16532b] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {L('3. Long-Haul FTL (3)')}
              </button>
            </div>
          </div>

          {/* Platform Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPlatforms.map((platform) => (
              <div 
                key={platform.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-[#16532b] shadow-xs hover:shadow-sm transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-black text-slate-900">{platform.name}</h4>
                        {platform.isTopChoice && (
                          <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-100 text-[#16532b] px-2 py-0.5 rounded border border-emerald-300">
                            Recommended
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-bold text-slate-500">{platform.categoryLabel}</span>
                    </div>

                    <a
                      href={platform.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                      title={`Visit ${platform.name} official portal`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {platform.tagline}
                  </p>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Fleet Types:</span>
                      <span className="font-bold text-slate-900 text-right">{platform.fleetTypes.slice(0, 2).join(', ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Payload Capacity:</span>
                      <span className="font-bold text-slate-900 font-mono">{platform.capacityRange}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-medium">Pricing Model:</span>
                      <span className="font-bold text-[#16532b] font-mono">{platform.pricingModel}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-slate-200">
                      <span className="text-slate-500 font-medium">Arrival Time:</span>
                      <span className="font-black text-slate-900">{platform.etaWindow}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-600 bg-emerald-50/60 p-2 rounded-lg border border-emerald-200/60 font-medium">
                    🎯 <strong>Ideal for:</strong> {platform.idealFor}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {platform.features.map((feat, i) => (
                      <span key={i} className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <a
                    href={platform.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1"
                  >
                    <span>Visit {platform.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    onClick={() => {
                      setActiveTab('BOOK');
                    }}
                    className="bg-[#16532b] hover:bg-green-800 text-white text-xs font-black px-3.5 py-1.5 rounded-xl transition-all shadow-xs flex items-center gap-1 cursor-pointer"
                  >
                    <span>{L('Select for Booking')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: INSTANT FREIGHT ESTIMATOR & ESCROW BOOKING */}
      {activeTab === 'BOOK' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left 7 Cols: Parameters */}
            <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <Package className="w-4 h-4 text-[#16532b]" />
                  {L('Freight Dispatch Parameters')}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">
                  Configure origin, destination, and payload weight to calculate exact 50/50 logistics escrow.
                </p>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-1.5">
                  {L('1. Farm-Gate Origin')}
                </label>
                <input
                  type="text"
                  value={bookPickup}
                  onChange={(e) => setBookPickup(e.target.value)}
                  className="w-full text-xs font-bold text-slate-900 border border-slate-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-[#16532b] bg-slate-50"
                  placeholder="e.g. Pimpalgaon Baswant, Nashik"
                />
              </div>

              {/* Destination */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-1.5">
                  {L('2. Wholesaler / APMC Destination')}
                </label>
                <input
                  type="text"
                  value={bookDestination}
                  onChange={(e) => setBookDestination(e.target.value)}
                  className="w-full text-xs font-bold text-slate-900 border border-slate-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-[#16532b] bg-slate-50"
                  placeholder="e.g. Vashi APMC Terminal, Navi Mumbai"
                />
              </div>

              {/* Sliders: Distance & Weight */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-black text-slate-700">
                    <span>{L('Highway Distance')}</span>
                    <span className="font-mono text-[#16532b] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {bookDistanceKm} km
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="800"
                    step="10"
                    value={bookDistanceKm}
                    onChange={(e) => setBookDistanceKm(Number(e.target.value))}
                    className="w-full accent-[#16532b] cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-black text-slate-700">
                    <span>{L('Cargo Weight')}</span>
                    <span className="font-mono text-[#16532b] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {bookWeightKg} kg
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="10000"
                    step="50"
                    value={bookWeightKg}
                    onChange={(e) => setBookWeightKg(Number(e.target.value))}
                    className="w-full accent-[#16532b] cursor-pointer"
                  />
                </div>
              </div>

              {/* Suggested Carrier Platform */}
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-1 text-xs">
                <span className="font-black text-[#16532b] uppercase tracking-wide block text-[10px]">
                  Recommended Carrier Category for this Payload:
                </span>
                <p className="font-bold text-slate-900">
                  {getRecommendedPlatform()}
                </p>
                <p className="text-[11px] text-slate-600 mt-1 font-medium">
                  {bookWeightKg <= 20
                    ? 'Under 20 kg: Express hyperlocal courier (Borzo / Dunzo) saves up to 75% over hiring a commercial truck.'
                    : bookWeightKg <= 2000
                    ? 'Medium farm batch: Tata Ace / Bolero Pickup via Porter provides instant booking and integrated labor.'
                    : 'Heavy commercial harvest: Multi-ton FTL (Vahak / WheelsEye) provides competitive freight bidding.'}
                </p>
              </div>

              {/* Google Maps Route Verification */}
              <div className="pt-2 flex items-center justify-between">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(bookPickup)}&destination=${encodeURIComponent(bookDestination)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-black text-[#16532b] hover:underline cursor-pointer"
                >
                  <Navigation className="w-4 h-4 text-emerald-700" />
                  <span>Verify exact highway route & tolls on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right 5 Cols: 50/50 Escrow Breakdown Card */}
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
              <div className="border-b border-slate-100 pb-3">
                <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider">
                  Freight Breakdown & Escrow
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-black text-slate-900 font-mono">
                    ₹{estimatedFreightTotal.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Total Transport Bill
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-800 uppercase block">Farmer Share (50%)</span>
                    <span className="text-base font-black text-[#16532b] font-mono">₹{farmerShare50.toLocaleString('en-IN')}</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-800 bg-white px-2 py-0.5 rounded border border-emerald-200">
                    Auto-settled from sale
                  </span>
                </div>

                <div className="p-3.5 bg-blue-50 rounded-xl border border-blue-200 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold text-blue-800 uppercase block">Wholesaler Share (50%)</span>
                    <span className="text-base font-black text-blue-700 font-mono">₹{wholesalerShare50.toLocaleString('en-IN')}</span>
                  </div>
                  <span className="text-[10px] font-bold text-blue-800 bg-white px-2 py-0.5 rounded border border-blue-200">
                    Deposited upfront
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Driver Guaranteed Advance</span>
                    <span className="text-sm font-black text-slate-900 font-mono">100% Locked in Escrow</span>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                </div>
              </div>

              <button
                onClick={() => {
                  setBookingConfirmed(true);
                  setTimeout(() => setBookingConfirmed(false), 5000);
                }}
                className="w-full py-3.5 rounded-xl bg-[#16532b] hover:bg-green-800 text-white font-black text-xs transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{L('Confirm & Lock Digital 50/50 Freight Escrow')}</span>
              </button>

              {bookingConfirmed && (
                <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-bold border border-emerald-300 animate-fade-in flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Freight Escrow locked! Dispatch order transmitted to carrier partner.</span>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
