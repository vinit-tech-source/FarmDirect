import React, { useState, useEffect, useMemo, useRef } from 'react';
import type { CropListing, TransporterProfile, TransportLoadJob, CropCategory } from '../types';
import {
  Truck, LayoutDashboard, UserCheck, PackageSearch, Navigation, Wallet,
  Layers, LogOut, ShieldCheck, CheckCircle2, MapPin, Star,
  AlertTriangle, Edit3, Eye, ArrowRight,
  ExternalLink, Plus, X, BarChart2, BadgeCheck,
  Building2, CreditCard, Radio, Check, Menu, Bot
} from 'lucide-react';
import { LogisticsHub } from './LogisticsHub';
import { LiveTransportMap } from './LiveTransportMap';
import { AiShelfLifeRouting } from './AiShelfLifeRouting';
import { LanguageSelector } from './LanguageSelector';
import { AiAssistantModal } from './AiAssistantModal';
import { api } from '../api';
import { useAppText } from '../locales/useAppText';

interface TransporterPanelProps {
  user: {
    name: string;
    phone: string;
    role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
    location: string;
  } | null;
  listings: CropListing[];
  onNavigateToRole: (view: 'LANDING' | 'FARMER' | 'WHOLESALER' | 'LOGISTICS' | 'SANDBOX' | 'MARKET') => void;
  onLogout: () => void;
}

const STORAGE_KEY_PREFIX = 'farmdirect_transporter_profile_v1_';

const INITIAL_JOBS: TransportLoadJob[] = [
  {
    id: 'job_8492',
    tripCode: 'TR-8492',
    cropTitle: '500 kg Desi Red Tomatoes (Grade A)',
    category: 'CAT_C',
    weightKg: 500,
    farmerName: 'Ramesh Patel',
    farmerPhoneMasked: '+91 98221 XXXXX',
    origin: 'Pimpalgaon Baswant, Nashik',
    wholesalerName: 'Amit Agarwal (Vashi)',
    destination: 'Vashi APMC Market, Navi Mumbai',
    distanceKm: 160,
    estimatedHours: 4.0,
    shelfLifeHours: 48,
    totalFreightRs: 4000,
    farmerShareRs: 2000,
    wholesalerShareRs: 2000,
    upfrontAdvanceRs: 4000,
    urgency: 'URGENT_PERISHABLE',
    status: 'IN_TRANSIT',
    pickupWindow: 'Departed Today, 08:00 AM',
    progressPercent: 80,
    currentCheckpoint: 'Thane Bypass (KM 128 / 160)',
    speedKmh: 44,
    cargoTempC: 14.8
  },
  {
    id: 'job_9014',
    tripCode: 'TR-9014',
    cropTitle: '650 kg Fresh Baby Spinach (Palak)',
    category: 'CAT_C',
    weightKg: 650,
    farmerName: 'Suresh Shinde',
    farmerPhoneMasked: '+91 97642 XXXXX',
    origin: 'Junnar Farm Cluster, Pune',
    wholesalerName: 'Mahalaxmi Greens, Dadar',
    destination: 'Dadar Vegetable Market, Mumbai',
    distanceKm: 145,
    estimatedHours: 3.6,
    shelfLifeHours: 24,
    totalFreightRs: 3650,
    farmerShareRs: 1825,
    wholesalerShareRs: 1825,
    upfrontAdvanceRs: 3650,
    urgency: 'URGENT_PERISHABLE',
    status: 'AVAILABLE',
    pickupWindow: 'Pickup Window: Within 45 mins',
    progressPercent: 0
  },
  {
    id: 'job_9021',
    tripCode: 'TR-9021',
    cropTitle: '1,200 kg Nashik Red Onions (N-53)',
    category: 'CAT_B',
    weightKg: 1200,
    farmerName: 'Kiran Deshmukh',
    farmerPhoneMasked: '+91 94231 XXXXX',
    origin: 'Lasalgaon APMC Belt, Nashik',
    wholesalerName: 'Pune Agro Syndicate',
    destination: 'Gultekdi Market Yard, Pune',
    distanceKm: 215,
    estimatedHours: 5.2,
    shelfLifeHours: 720,
    totalFreightRs: 5400,
    farmerShareRs: 2700,
    wholesalerShareRs: 2700,
    upfrontAdvanceRs: 5400,
    urgency: 'STANDARD',
    status: 'AVAILABLE',
    pickupWindow: 'Pickup Today, 05:30 PM',
    progressPercent: 0
  },
  {
    id: 'job_9035',
    tripCode: 'TR-9035',
    cropTitle: '1,400 kg Indrayani Raw Rice Sacks',
    category: 'CAT_A',
    weightKg: 1400,
    farmerName: 'Prakash Kulkarni',
    farmerPhoneMasked: '+91 98501 XXXXX',
    origin: 'Maval Cooperative Yard, Pune',
    wholesalerName: 'Sahyadri Grain Mart',
    destination: 'Kolhapur APMC Terminal',
    distanceKm: 235,
    estimatedHours: 5.5,
    shelfLifeHours: 4320,
    totalFreightRs: 5900,
    farmerShareRs: 2950,
    wholesalerShareRs: 2950,
    upfrontAdvanceRs: 5900,
    urgency: 'STANDARD',
    status: 'AVAILABLE',
    pickupWindow: 'Pickup Tomorrow, 07:00 AM',
    progressPercent: 0
  },
  {
    id: 'job_8411',
    tripCode: 'TR-8411',
    cropTitle: '950 kg Greenhouse Capsicum & Tomatoes',
    category: 'CAT_C',
    weightKg: 950,
    farmerName: 'Mahesh Pawar',
    farmerPhoneMasked: '+91 99220 XXXXX',
    origin: 'Dindori Polyhouse Hub, Nashik',
    wholesalerName: 'FreshCart Vashi Hub',
    destination: 'Vashi APMC Terminal, Mumbai',
    distanceKm: 168,
    estimatedHours: 4.1,
    shelfLifeHours: 52,
    totalFreightRs: 4200,
    farmerShareRs: 2100,
    wholesalerShareRs: 2100,
    upfrontAdvanceRs: 4200,
    urgency: 'URGENT_PERISHABLE',
    status: 'DELIVERED',
    pickupWindow: 'Delivered Yesterday, 06:10 PM',
    progressPercent: 100,
    currentCheckpoint: 'Delivered & Escrow Settled'
  }
];

function createDefaultProfile(user: TransporterPanelProps['user']): TransporterProfile {
  return {
    id: `trans_${(user?.phone || '9422081234').replace(/\D/g, '').slice(-6)}`,
    fullName: user?.name || 'Santosh Gite',
    agencyName: 'Gite Agro Fleet & Cold-Safe Logistics',
    phone: user?.phone || '+91 94220 81234',
    altPhone: '+91 98230 77412',
    baseLocation: user?.location || 'Pimpalgaon APMC Yard, Nashik',
    experienceYears: 8,
    bio: 'Specialized in rapid farm-gate perishable evacuation (Tomatoes, Leafy Greens & Grapes) along Nashik-Mumbai & Pune-Satara APMC corridors with AIS-140 GPS telemetry and zero spoilage claims.',
    languages: ['Marathi', 'Hindi', 'English'],
    dutyStatus: 'AVAILABLE',
    rating: 4.9,
    completedTrips: 142,
    onTimeRate: 98.6,
    spoilageClaims: 0,
    vehicleCategory: 'Pickup Truck (1.5 Ton)',
    vehicleModel: 'Mahindra Bolero Pik-Up ExtraStrong',
    vehicleNumber: 'MH-15-HG-9090',
    maxPayloadKg: 1500,
    bodyType: 'Ventilated Crate Rack + Thermal Tarpaulin',
    ais140GpsId: 'AIS140-MH15-8842',
    ratePerKm: 25,
    minTripFareRs: 450,
    helperAvailable: true,
    licenseNumber: 'MH15 20180049218',
    licenseExpiry: '2034-08-15',
    permitType: 'STATE_MH',
    insurancePolicyNo: 'ICICI-COM-9948210',
    insuranceValidTill: '2027-03-31',
    aadhaarLast4: '4812',
    pucValid: true,
    preferredCorridors: [
      'Nashik ⇄ Vashi APMC (Mumbai)',
      'Pimpalgaon ⇄ Pune Gultekdi',
      'Lasalgaon ⇄ Surat APMC',
      'Dindori ⇄ Dadar Market'
    ],
    maxRangeKm: 320,
    acceptedCategories: ['CAT_A', 'CAT_B', 'CAT_C'],
    bankName: 'State Bank of India (SBI)',
    accountHolder: user?.name || 'Santosh Gite',
    accountNumberMasked: 'XXXXXX4921',
    ifscCode: 'SBIN0004128',
    upiId: 'santosh.fleet@oksbi',
    kycVerified: true
  };
}

export const TransporterPanel: React.FC<TransporterPanelProps> = ({
  user,
  listings,
  onNavigateToRole,
  onLogout
}) => {
  const { L } = useAppText();
  const storageKey = `${STORAGE_KEY_PREFIX}${(user?.phone || 'default').replace(/\s+/g, '')}`;

  const [profile, setProfile] = useState<TransporterProfile>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return createDefaultProfile(user);
  });

  const [activeNav, setActiveNav] = useState<
    'DASHBOARD' | 'PROFILE' | 'LOAD_BOARD' | 'ACTIVE_TRIPS' | 'EARNINGS' | 'NETWORK_HUB'
  >('DASHBOARD');

  // Toggle inside PROFILE between Executive Professional View and Full Editor
  const [profileViewMode, setProfileViewMode] = useState<'PROFESSIONAL_VIEW' | 'EDIT_FORM'>('PROFESSIONAL_VIEW');
  const [profileDraft, setProfileDraft] = useState<TransporterProfile>(profile);
  const [newCorridorInput, setNewCorridorInput] = useState('');
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);

  // Jobs / Trips State
  const [jobs, setJobs] = useState<TransportLoadJob[]>(INITIAL_JOBS);
  const [loadFilterCat, setLoadFilterCat] = useState<'ALL' | CropCategory>('ALL');
  const [loadSearch, setLoadSearch] = useState('');
  const [selectedTripId, setSelectedTripId] = useState<string>('job_8492');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    window.scrollTo(0, 0);
  }, [activeNav, profileViewMode]);

  // Sync profile from backend API on mount if available
  useEffect(() => {
    const phoneKey = user?.phone || profile.phone;
    api.getTransporterProfile(phoneKey)
      .then((res) => {
        if (res?.found && res?.profile) {
          setProfile(res.profile);
          setProfileDraft(res.profile);
          try {
            localStorage.setItem(storageKey, JSON.stringify(res.profile));
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {
        // Offline or backend unavailable: localStorage fallback already loaded
      });
  }, [user?.phone]);

  // Also inject any active user-created crop listings as transport opportunities if not already represented
  const allAvailableLoads = useMemo(() => {
    const dynamicFromListings: TransportLoadJob[] = listings
      .filter((c) => !c.id.includes('101') && !c.id.includes('102'))
      .slice(0, 2)
      .map((crop, idx) => {
        const dist = crop.distanceKm || 140;
        const freight = Math.max(profile.minTripFareRs, Math.round(dist * profile.ratePerKm));
        return {
          id: `listing_job_${crop.id}`,
          tripCode: `TR-${9100 + idx}`,
          cropTitle: `${crop.stockKg} kg ${crop.title}`,
          category: crop.category,
          weightKg: crop.stockKg,
          farmerName: crop.farmerName,
          farmerPhoneMasked: '+91 98XXX XXXXX',
          origin: crop.farmerLocation || 'Nashik Rural Farm Gate',
          wholesalerName: 'Verified APMC Wholesaler',
          destination: 'Vashi APMC Market, Mumbai',
          distanceKm: dist,
          estimatedHours: +(dist / 40).toFixed(1),
          shelfLifeHours: crop.predictedShelfLifeHours || 48,
          totalFreightRs: freight,
          farmerShareRs: Math.round(freight / 2),
          wholesalerShareRs: Math.round(freight / 2),
          upfrontAdvanceRs: freight,
          urgency: crop.category === 'CAT_C' ? 'URGENT_PERISHABLE' : 'STANDARD',
          status: 'AVAILABLE',
          pickupWindow: 'Ready for Immediate Dispatch',
          progressPercent: 0
        };
      });

    const combined = [...jobs];
    dynamicFromListings.forEach((dj) => {
      if (!combined.some((j) => j.id === dj.id)) {
        combined.push(dj);
      }
    });
    return combined;
  }, [jobs, listings, profile.minTripFareRs, profile.ratePerKm]);

  const availableLoads = allAvailableLoads.filter((j) => j.status === 'AVAILABLE');
  const activeTrips = allAvailableLoads.filter((j) => j.status === 'ASSIGNED' || j.status === 'PICKED_UP' || j.status === 'IN_TRANSIT');
  const deliveredTrips = allAvailableLoads.filter((j) => j.status === 'DELIVERED');

  // Dynamic Profile Completeness Score
  const profileCompleteness = useMemo(() => {
    const checks = [
      Boolean(profile.fullName.trim()),
      Boolean(profile.agencyName.trim()),
      Boolean(profile.phone.trim()),
      Boolean(profile.baseLocation.trim()),
      Boolean(profile.vehicleModel.trim()),
      Boolean(profile.vehicleNumber.trim()),
      profile.maxPayloadKg > 0,
      Boolean(profile.licenseNumber.trim()),
      Boolean(profile.insurancePolicyNo.trim()),
      profile.preferredCorridors.length > 0,
      Boolean(profile.upiId.trim() || profile.ifscCode.trim())
    ];
    const passed = checks.filter(Boolean).length;
    return Math.round((passed / checks.length) * 100);
  }, [profile]);

  const showToast = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 4000);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated: TransporterProfile = {
      ...profileDraft,
      kycVerified: Boolean(profileDraft.licenseNumber.trim() && profileDraft.vehicleNumber.trim())
    };
    setProfile(updated);
    setProfileDraft(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {
      // ignore
    }
    try {
      await api.saveTransporterProfile(updated);
    } catch {
      // saved locally even if offline
    }
    setProfileViewMode('PROFESSIONAL_VIEW');
    showToast('Transporter Profile & KYC Fleet Dossier saved successfully!');
  };

  const handleToggleLanguage = (lang: string) => {
    setProfileDraft((prev) => {
      const exists = prev.languages.includes(lang);
      const next = exists ? prev.languages.filter((l) => l !== lang) : [...prev.languages, lang];
      return { ...prev, languages: next.length > 0 ? next : ['Marathi'] };
    });
  };

  const handleToggleCategory = (cat: CropCategory) => {
    setProfileDraft((prev) => {
      const exists = prev.acceptedCategories.includes(cat);
      const next = exists ? prev.acceptedCategories.filter((c) => c !== cat) : [...prev.acceptedCategories, cat];
      return { ...prev, acceptedCategories: next.length > 0 ? next : ['CAT_C'] };
    });
  };

  const handleAddCorridor = () => {
    const val = newCorridorInput.trim();
    if (!val) return;
    if (!profileDraft.preferredCorridors.includes(val)) {
      setProfileDraft((prev) => ({
        ...prev,
        preferredCorridors: [...prev.preferredCorridors, val]
      }));
    }
    setNewCorridorInput('');
  };

  const handleRemoveCorridor = (corridor: string) => {
    setProfileDraft((prev) => ({
      ...prev,
      preferredCorridors: prev.preferredCorridors.filter((c) => c !== corridor)
    }));
  };

  const handleDutyStatusChange = async (status: TransporterProfile['dutyStatus']) => {
    const updated = { ...profile, dutyStatus: status };
    setProfile(updated);
    setProfileDraft(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
      await api.saveTransporterProfile(updated);
    } catch {
      // ignore
    }
    showToast(`Duty Status updated to ${status === 'AVAILABLE' ? 'Available for Loads' : status === 'ON_TRIP' ? 'On Active Trip' : 'Off Duty'}`);
  };

  const handleAcceptLoad = (job: TransportLoadJob) => {
    const acceptedJob: TransportLoadJob = {
      ...job,
      status: 'ASSIGNED',
      progressPercent: 15,
      currentCheckpoint: `Dispatched towards ${job.origin}`,
      speedKmh: 42,
      cargoTempC: 15.2
    };
    setJobs((prev) => {
      const exists = prev.some((j) => j.id === job.id);
      if (exists) {
        return prev.map((j) => (j.id === job.id ? acceptedJob : j));
      }
      return [acceptedJob, ...prev];
    });
    setSelectedTripId(job.id);
    setActiveNav('ACTIVE_TRIPS');
    showToast(`Load #${job.tripCode} accepted! ₹${job.upfrontAdvanceRs.toLocaleString('en-IN')} locked in 100% Upfront Escrow.`);
  };

  const handleAdvanceTripStage = (jobId: string) => {
    setJobs((prev) =>
      prev.map((j) => {
        if (j.id !== jobId) return j;
        if (j.status === 'ASSIGNED') {
          return {
            ...j,
            status: 'PICKED_UP',
            progressPercent: 35,
            currentCheckpoint: `Loaded & Sealed at ${j.origin}`
          };
        }
        if (j.status === 'PICKED_UP') {
          return {
            ...j,
            status: 'IN_TRANSIT',
            progressPercent: 72,
            currentCheckpoint: `Highway Transit en route to ${j.destination}`,
            speedKmh: 48
          };
        }
        if (j.status === 'IN_TRANSIT') {
          return {
            ...j,
            status: 'DELIVERED',
            progressPercent: 100,
            currentCheckpoint: `Delivered at ${j.destination} • Escrow Released`
          };
        }
        return j;
      })
    );
    showToast('Trip milestone updated & synced with Farmer and Wholesaler portals.');
  };

  const filteredAvailableLoads = availableLoads.filter((job) => {
    const matchesCat = loadFilterCat === 'ALL' || job.category === loadFilterCat;
    const matchesSearch =
      job.cropTitle.toLowerCase().includes(loadSearch.toLowerCase()) ||
      job.origin.toLowerCase().includes(loadSearch.toLowerCase()) ||
      job.destination.toLowerCase().includes(loadSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const totalEscrowEarned = deliveredTrips.reduce((sum, t) => sum + t.upfrontAdvanceRs, 0) + 34200;
  const activeEscrowLocked = activeTrips.reduce((sum, t) => sum + t.upfrontAdvanceRs, 0);

  const selectedActiveTrip = activeTrips.find((t) => t.id === selectedTripId) || activeTrips[0] || jobs[0];

  const initials = profile.fullName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-[#f8fafc] font-sans text-slate-900">

      {/* LEFT SIDEBAR (Deep Fleet Navy #0f172a) */}
      <aside className="w-68 h-screen bg-[#0f172a] text-white flex-col justify-between p-5 shrink-0 hidden md:flex sticky top-0 overflow-y-auto shadow-xl z-20 select-none border-r border-slate-800">
        <div className="space-y-5">
          {/* Brand Logo */}
          <div>
            <div
              className="flex items-center gap-2.5 cursor-pointer group"
              onClick={() => onNavigateToRole('LANDING')}
            >
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-950/50 group-hover:scale-105 transition-transform">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-white">{L('FarmDirect')}</span>
                <p className="text-[10px] font-extrabold uppercase text-blue-300 tracking-wider leading-none mt-0.5">
                  {L('TRANSPORTER PORTAL')}
                </p>
              </div>
            </div>
          </div>

          {/* Driver Mini Identity Card */}
          <div
            onClick={() => setActiveNav('PROFILE')}
            className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 hover:border-blue-500/60 transition-all cursor-pointer space-y-2.5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center font-black text-sm text-white shrink-0 shadow">
                {initials || 'TR'}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-black text-white truncate">{profile.fullName}</p>
                  {profile.kycVerified && (
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  )}
                </div>
                <p className="text-[10px] text-slate-400 font-mono truncate">{profile.vehicleNumber}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-700/70 text-[10px] font-bold">
              <span className="flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    profile.dutyStatus === 'AVAILABLE'
                      ? 'bg-emerald-400 animate-pulse'
                      : profile.dutyStatus === 'ON_TRIP'
                      ? 'bg-amber-400 animate-pulse'
                      : 'bg-slate-400'
                  }`}
                />
                <span className="text-slate-200">
                  {profile.dutyStatus === 'AVAILABLE'
                    ? L('On Duty • Available')
                    : profile.dutyStatus === 'ON_TRIP'
                    ? L('On Active Trip')
                    : L('Offline')}
                </span>
              </span>
              <span className="text-emerald-300 font-mono">{profileCompleteness}%</span>
            </div>
          </div>

          {/* Primary Navigation */}
          <nav className="space-y-1">
            <button
              onClick={() => setActiveNav('DASHBOARD')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                activeNav === 'DASHBOARD'
                  ? 'bg-blue-600 text-white shadow-md font-bold border border-blue-400/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white font-medium'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{L('Command Dashboard')}</span>
            </button>

            <button
              onClick={() => setActiveNav('PROFILE')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                activeNav === 'PROFILE'
                  ? 'bg-blue-600 text-white shadow-md font-bold border border-blue-400/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <UserCheck className="w-4 h-4" />
                <span>{L('Full Profile & Fleet')}</span>
              </div>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-black font-mono ${
                  profileCompleteness === 100
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {profileCompleteness}%
              </span>
            </button>

            <button
              onClick={() => setActiveNav('LOAD_BOARD')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                activeNav === 'LOAD_BOARD'
                  ? 'bg-blue-600 text-white shadow-md font-bold border border-blue-400/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <PackageSearch className="w-4 h-4" />
                <span>{L('Available Loads')}</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 bg-emerald-500/25 text-emerald-300 rounded-full font-black font-mono">
                {availableLoads.length}
              </span>
            </button>

            <button
              onClick={() => setActiveNav('ACTIVE_TRIPS')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                activeNav === 'ACTIVE_TRIPS'
                  ? 'bg-blue-600 text-white shadow-md font-bold border border-blue-400/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <Navigation className="w-4 h-4" />
                <span>{L('Active Trips & GPS')}</span>
              </div>
              {activeTrips.length > 0 && (
                <span className="text-[10px] px-2 py-0.5 bg-amber-500/25 text-amber-300 rounded-full font-black font-mono">
                  {activeTrips.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveNav('EARNINGS')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                activeNav === 'EARNINGS'
                  ? 'bg-blue-600 text-white shadow-md font-bold border border-blue-400/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white font-medium'
              }`}
            >
              <Wallet className="w-4 h-4" />
              <span>{L('Escrow Wallet')}</span>
            </button>

            <button
              onClick={() => setActiveNav('NETWORK_HUB')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                activeNav === 'NETWORK_HUB'
                  ? 'bg-blue-600 text-white shadow-md font-bold border border-blue-400/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white font-medium'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>{L('Carrier Directory')}</span>
            </button>

            <div className="pt-3 mt-3 border-t border-slate-800 space-y-1">
              <button
                onClick={() => onNavigateToRole('MARKET')}
                className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
              >
                <BarChart2 className="w-4 h-4 text-emerald-400" />
                <span>{L('Live Mandi Rates')}</span>
              </button>
              <button
                onClick={() => onNavigateToRole('LANDING')}
                className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-800 hover:text-white transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 text-slate-400 rotate-180" />
                <span>{L('Back to Home')}</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Bottom Logout */}
        <div className="pt-4 border-t border-slate-800">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-black bg-slate-800/80 hover:bg-rose-950/70 text-slate-300 hover:text-rose-200 border border-slate-700 hover:border-rose-700/60 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{L('Sign Out')}</span>
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div ref={scrollContainerRef} className="flex-1 h-screen overflow-y-auto flex flex-col">
        {/* Top Mobile & Action Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 md:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
              aria-label="Toggle Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-slate-900">
                  {activeNav === 'DASHBOARD' && L('Transporter Command Center')}
                  {activeNav === 'PROFILE' && L('Transporter Full Profile & Carrier Dossier')}
                  {activeNav === 'LOAD_BOARD' && L('Farm-Gate Load Dispatch Board')}
                  {activeNav === 'ACTIVE_TRIPS' && L('Active Trips & AIS-140 Live Telematics')}
                  {activeNav === 'EARNINGS' && L('50/50 Escrow Wallet & Advance Ledger')}
                  {activeNav === 'NETWORK_HUB' && L('National Multi-Carrier Network Hub')}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
                  <Radio className="w-3 h-3 text-blue-600 animate-pulse" />
                  {L('AIS-140 Sync')}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                {profile.agencyName} • {profile.vehicleNumber} ({profile.vehicleCategory})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Quick View Profile Pill */}
            <button
              onClick={() => {
                setActiveNav('PROFILE');
                setProfileViewMode('PROFESSIONAL_VIEW');
              }}
              className="hidden sm:flex items-center gap-1.5 text-xs font-black px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-800 border border-slate-200 hover:border-blue-300 transition-all cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-blue-600" />
              <span>{L('Professional View')}</span>
            </button>
            <LanguageSelector />
          </div>
        </header>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0f172a] text-white p-4 space-y-2 border-b border-slate-800">
            {[
              { id: 'DASHBOARD', label: L('Command Dashboard') },
              { id: 'PROFILE', label: `${L('Full Profile & Fleet')} (${profileCompleteness}%)` },
              { id: 'LOAD_BOARD', label: `${L('Available Loads')} (${availableLoads.length})` },
              { id: 'ACTIVE_TRIPS', label: `${L('Active Trips & GPS')} (${activeTrips.length})` },
              { id: 'EARNINGS', label: L('Escrow Wallet') },
              { id: 'NETWORK_HUB', label: L('Carrier Directory') }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveNav(item.id as typeof activeNav);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold ${
                  activeNav === item.id ? 'bg-blue-600 text-white' : 'text-slate-300 bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-slate-800 grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateToRole('MARKET');
                }}
                className="px-3 py-2 rounded-xl bg-slate-800 text-emerald-300 text-xs font-bold cursor-pointer"
              >
                {L('Live Mandi Rates')}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateToRole('LANDING');
                }}
                className="px-3 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold cursor-pointer"
              >
                {L('Back to Home')}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="px-3 py-2 rounded-xl bg-rose-950/70 text-rose-200 text-xs font-bold cursor-pointer"
              >
                {L('Sign Out')}
              </button>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {saveToast && (
          <div className="mx-4 md:mx-8 mt-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between gap-3 shadow-sm animate-fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{saveToast}</span>
            </div>
            <button onClick={() => setSaveToast(null)} className="text-emerald-700 hover:text-emerald-950 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* CONTENT BODY */}
        <main className="p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6 pb-16">

          {/* ==================== 1. COMMAND DASHBOARD ==================== */}
          {activeNav === 'DASHBOARD' && (
            <div className="space-y-6 animate-fade-in">
              {/* Executive Driver Welcome Hero */}
              <div className="bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white rounded-3xl p-6 md:p-8 border border-slate-700/80 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-2xl font-black text-white shadow-lg shrink-0 border-2 border-white/20">
                    {initials || 'TR'}
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h1 className="text-2xl md:text-3xl font-black tracking-tight">
                        {L('Welcome, {{name}}', { name: profile.fullName })}
                      </h1>
                      {profile.kycVerified && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                          <BadgeCheck className="w-3.5 h-3.5" /> {L('Verified Fleet Partner')}
                        </span>
                      )}
                    </div>
                    <p className="text-xs md:text-sm text-slate-300 font-medium">
                      {profile.agencyName} • {profile.baseLocation} • {profile.vehicleModel} (<span className="font-mono text-blue-300">{profile.vehicleNumber}</span>)
                    </p>
                  </div>
                </div>

                {/* Duty Status Switcher + Quick Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-700 text-xs font-bold">
                    {(['AVAILABLE', 'ON_TRIP', 'OFFLINE'] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() => handleDutyStatusChange(status)}
                        className={`px-3 py-2 rounded-lg transition-all cursor-pointer ${
                          profile.dutyStatus === status
                            ? status === 'AVAILABLE'
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : status === 'ON_TRIP'
                              ? 'bg-amber-600 text-white shadow-xs'
                              : 'bg-slate-600 text-white shadow-xs'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {status === 'AVAILABLE' ? L('Available') : status === 'ON_TRIP' ? L('On Trip') : L('Offline')}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      setProfileDraft(profile);
                      setProfileViewMode('EDIT_FORM');
                      setActiveNav('PROFILE');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>{L('Edit Full Profile')}</span>
                  </button>
                </div>
              </div>

              {/* Profile Completeness Alert if < 100% */}
              {profileCompleteness < 100 && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                    <div>
                      <h4 className="text-xs font-black text-amber-950">
                        {L('Your Transporter Profile is {{pct}}% Complete', { pct: profileCompleteness })}
                      </h4>
                      <p className="text-xs text-amber-800 font-medium mt-0.5">
                        {L('Complete your license, insurance, and escrow bank/UPI details to unlock priority perishable dispatches.')}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setProfileDraft(profile);
                      setProfileViewMode('EDIT_FORM');
                      setActiveNav('PROFILE');
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-black shrink-0 cursor-pointer"
                  >
                    {L('Complete Profile Now')}
                  </button>
                </div>
              )}

              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">{L('Escrow Earnings')}</span>
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#16532b] flex items-center justify-center">
                      <Wallet className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-2xl font-black text-slate-900 font-mono">
                    ₹{totalEscrowEarned.toLocaleString('en-IN')}
                  </div>
                  <p className="text-xs font-bold text-emerald-700">
                    +₹{activeEscrowLocked.toLocaleString('en-IN')} {L('Escrow Locked').toLowerCase()}
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">{L('Trips & Reliability')}</span>
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                      <Truck className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-2xl font-black text-slate-900 font-mono">
                    {profile.completedTrips + deliveredTrips.length} {L('Completed Trips')}
                  </div>
                  <p className="text-xs font-bold text-blue-700">
                    {profile.onTimeRate}% {L('On-Time Shelf-Safe')} • {activeTrips.length} {L('LIVE')}
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">{L('Nearby Load Board')}</span>
                    <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                      <PackageSearch className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-2xl font-black text-slate-900 font-mono">
                    {availableLoads.length}
                  </div>
                  <p className="text-xs font-bold text-orange-700">
                    {L('100% Upfront Driver Advance')}
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">{L('Carrier Rating')}</span>
                    <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                      <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                    </div>
                  </div>
                  <div className="text-2xl font-black text-slate-900 font-mono">
                    {profile.rating} / 5.0
                  </div>
                  <p className="text-xs font-bold text-slate-600">
                    {L('0 Spoilage Claims')}
                  </p>
                </div>
              </div>

              {/* Main 2-Column Split: Active Trip Spotlight + Professional Carrier Snapshot */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left 7 Cols: Active Trip & Priority Loads */}
                <div className="lg:col-span-7 space-y-6">
                  {selectedActiveTrip && (
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                            {selectedActiveTrip.status.replace('_', ' ')}
                          </span>
                          <h3 className="text-base font-black text-slate-900">
                            Active Run #{selectedActiveTrip.tripCode}
                          </h3>
                        </div>
                        <button
                          onClick={() => setActiveNav('ACTIVE_TRIPS')}
                          className="text-xs font-black text-blue-700 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <span>{L('Open Telematics')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-emerald-600" /> {selectedActiveTrip.origin}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-blue-600" /> {selectedActiveTrip.destination}
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full transition-all duration-500"
                            style={{ width: `${selectedActiveTrip.progressPercent}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[11px] font-mono text-slate-500">
                          <span>{selectedActiveTrip.currentCheckpoint || selectedActiveTrip.pickupWindow}</span>
                          <span className="font-bold text-slate-900">{selectedActiveTrip.progressPercent}% Complete</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-xs pt-1">
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                          <span className="text-[10px] font-bold text-slate-400 uppercase block">{L('Cargo')}</span>
                          <span className="font-black text-slate-900">{selectedActiveTrip.weightKg} kg ({selectedActiveTrip.category})</span>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                          <span className="text-[10px] font-bold text-slate-400 uppercase block">{L('Advance Payout')}</span>
                          <span className="font-black text-emerald-700 font-mono">₹{selectedActiveTrip.upfrontAdvanceRs.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                          <span className="text-[10px] font-bold text-slate-400 uppercase block">{L('Shelf-Life Margin')}</span>
                          <span className="font-black text-blue-700 font-mono">
                            {(selectedActiveTrip.shelfLifeHours - selectedActiveTrip.estimatedHours).toFixed(1)}h Safe
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quick Available Farm Loads Preview */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-black text-slate-900">{L('Ready for Dispatch Near {{city}}', { city: profile.baseLocation.split(',')[0] })}</h3>
                        <p className="text-xs text-slate-500 font-medium">{L('Matched to your {{kg}} kg payload capacity', { kg: profile.maxPayloadKg })}</p>
                      </div>
                      <button
                        onClick={() => setActiveNav('LOAD_BOARD')}
                        className="text-xs font-black text-blue-700 hover:underline cursor-pointer"
                      >
                        View All ({availableLoads.length}) &rarr;
                      </button>
                    </div>

                    <div className="space-y-3">
                      {availableLoads.slice(0, 2).map((job) => (
                        <div
                          key={job.id}
                          className="p-4 rounded-2xl border border-slate-200 hover:border-blue-300 bg-slate-50/70 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${
                                job.urgency === 'URGENT_PERISHABLE'
                                  ? 'bg-rose-50 text-rose-800 border-rose-200'
                                  : 'bg-blue-50 text-blue-800 border-blue-200'
                              }`}>
                                {job.urgency === 'URGENT_PERISHABLE' ? L('Urgent Perishable') : L('Standard Freight')}
                              </span>
                              <span className="text-xs font-black text-slate-900">{job.cropTitle}</span>
                            </div>
                            <p className="text-xs text-slate-600 font-medium">
                              {job.origin} ➔ {job.destination} ({job.distanceKm} km • ~{job.estimatedHours}h)
                            </p>
                            <p className="text-[11px] font-mono text-emerald-700 font-bold">
                              100% Advance: ₹{job.upfrontAdvanceRs.toLocaleString('en-IN')} • {job.pickupWindow}
                            </p>
                          </div>

                          <button
                            onClick={() => handleAcceptLoad(job)}
                            className="px-4 py-2.5 rounded-xl bg-[#0f172a] hover:bg-blue-700 text-white text-xs font-black transition-all shrink-0 cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{L('Accept Load')}</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right 5 Cols: Professional Fleet & Compliance Snapshot */}
                <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-blue-600" />
                      <span>{L('Professional Carrier Profile')}</span>
                    </h3>
                    <button
                      onClick={() => {
                        setActiveNav('PROFILE');
                        setProfileViewMode('PROFESSIONAL_VIEW');
                      }}
                      className="text-xs font-black text-blue-700 hover:underline cursor-pointer"
                    >
                      {L('Full Dossier →')}
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">{L('Primary Vehicle:')}</span>
                        <span className="font-black text-slate-900">{profile.vehicleModel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">{L('Registration No:')}</span>
                        <span className="font-black font-mono text-blue-700">{profile.vehicleNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">{L('Payload Limit:')}</span>
                        <span className="font-black text-slate-900">{profile.maxPayloadKg.toLocaleString('en-IN')} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">{L('Tariff Rate:')}</span>
                        <span className="font-black text-emerald-700 font-mono">₹{profile.ratePerKm}/km (Min ₹{profile.minTripFareRs})</span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                      <span className="text-[10px] font-black uppercase text-emerald-800 block">{L('Verified Credentials')}</span>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-700 font-semibold">{L('Driving License:')}</span>
                        <span className="font-mono font-bold text-slate-900">{profile.licenseNumber}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-700 font-semibold">{L('Permit Scope:')}</span>
                        <span className="font-bold text-slate-900">
                          {profile.permitType === 'NATIONAL_ALL_INDIA' ? 'All-India National Permit' : 'Maharashtra State Permit'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-700 font-semibold">{L('Escrow Settlement:')}</span>
                        <span className="font-mono font-bold text-emerald-800">{profile.upiId || profile.bankName}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-black uppercase text-slate-400 block mb-2">{L('Preferred APMC Corridors')}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {profile.preferredCorridors.map((c, idx) => (
                          <span key={idx} className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 2. FULL TRANSPORTER PROFILE & PROFESSIONAL VIEW ==================== */}
          {activeNav === 'PROFILE' && (
            <div className="space-y-6 animate-fade-in">
              {/* Top Mode Switcher Bar */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-black text-slate-900">{L('Transporter Identity & Fleet Profile')}</h2>
                    <p className="text-xs text-slate-500 font-medium">
                      {profileCompleteness}% • {L('Visible to Farmers & Wholesalers on Escrow Dispatch')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-black">
                  <button
                    onClick={() => setProfileViewMode('PROFESSIONAL_VIEW')}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all cursor-pointer ${
                      profileViewMode === 'PROFESSIONAL_VIEW'
                        ? 'bg-[#0f172a] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{L('Professional Carrier View')}</span>
                  </button>
                  <button
                    onClick={() => {
                      setProfileDraft(profile);
                      setProfileViewMode('EDIT_FORM');
                    }}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all cursor-pointer ${
                      profileViewMode === 'EDIT_FORM'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{L('Edit Full Profile')}</span>
                  </button>
                </div>
              </div>

              {/* VIEW A: EXECUTIVE PROFESSIONAL CARRIER DOSSIER */}
              {profileViewMode === 'PROFESSIONAL_VIEW' && (
                <div className="space-y-6">
                  {/* Hero Digital Carrier Card */}
                  <div className="bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#172554] text-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-700 relative overflow-hidden">
                    <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-3xl font-black text-white shadow-xl border-2 border-white/25 shrink-0">
                          {initials || 'TR'}
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h1 className="text-2xl md:text-3xl font-black tracking-tight">{profile.fullName}</h1>
                            {profile.kycVerified && (
                              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-black">
                                <BadgeCheck className="w-4 h-4" /> {L('KYC & RTO Verified')}
                              </span>
                            )}
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${
                              profile.dutyStatus === 'AVAILABLE'
                                ? 'bg-blue-500/20 text-blue-200 border-blue-400/30'
                                : 'bg-amber-500/20 text-amber-200 border-amber-400/30'
                            }`}>
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                              {profile.dutyStatus === 'AVAILABLE' ? L('Available for Instant Dispatch') : profile.dutyStatus}
                            </span>
                          </div>
                          <p className="text-sm font-bold text-blue-200 flex items-center gap-2 flex-wrap">
                            <Building2 className="w-4 h-4 text-blue-400" />
                            <span>{profile.agencyName}</span>
                            <span className="text-slate-400">•</span>
                            <MapPin className="w-4 h-4 text-emerald-400" />
                            <span>{profile.baseLocation}</span>
                          </p>
                          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                            {profile.bio}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {profile.languages.map((lang) => (
                              <span key={lang} className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-white/10 text-slate-200 border border-white/15">
                                {lang}
                              </span>
                            ))}
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-white/10 text-amber-200 border border-white/15">
                              {profile.experienceYears}+ Years Agro-Logistics Experience
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Performance Stamp */}
                      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 grid grid-cols-3 lg:grid-cols-1 gap-3 text-center lg:text-right shrink-0 min-w-[180px]">
                        <div>
                          <div className="text-2xl font-black text-amber-300 font-mono flex items-center justify-center lg:justify-end gap-1">
                            <span>{profile.rating}</span>
                            <Star className="w-5 h-5 fill-amber-300" />
                          </div>
                          <span className="text-[10px] uppercase font-bold text-slate-300">{L('Carrier Rating')}</span>
                        </div>
                        <div className="border-x lg:border-x-0 lg:border-y border-white/15 px-2 lg:py-2">
                          <div className="text-xl font-black text-white font-mono">{profile.completedTrips}</div>
                          <span className="text-[10px] uppercase font-bold text-slate-300">{L('Completed Trips')}</span>
                        </div>
                        <div>
                          <div className="text-xl font-black text-emerald-300 font-mono">{profile.onTimeRate}%</div>
                          <span className="text-[10px] uppercase font-bold text-slate-300">{L('On-Time Shelf-Safe')}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3-Column Professional Details Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Col 1: Fleet & Hardware */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                          <Truck className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-slate-900">{L('Vehicle & Fleet Specs')}</h3>
                          <p className="text-[11px] text-slate-500 font-medium">{L('Registered Commercial Unit')}</p>
                        </div>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('Category')}</span>
                          <span className="font-black text-slate-900">{profile.vehicleCategory}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('Vehicle Model')}</span>
                          <span className="font-black text-slate-900 text-right">{profile.vehicleModel}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('Plate Number')}</span>
                          <span className="font-black font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                            {profile.vehicleNumber}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('Payload Limit')}</span>
                          <span className="font-black font-mono text-slate-900">
                            {profile.maxPayloadKg.toLocaleString('en-IN')} kg ({(profile.maxPayloadKg / 1000).toFixed(1)} T)
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('Body / Protection')}</span>
                          <span className="font-bold text-slate-900 text-right max-w-[170px]">{profile.bodyType}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('AIS-140 GPS Unit')}</span>
                          <span className="font-mono font-bold text-emerald-700">{profile.ais140GpsId || 'Active'}</span>
                        </div>
                        <div className="flex justify-between py-1.5">
                          <span className="text-slate-500 font-medium">{L('Rate & Helper')}</span>
                          <span className="font-black text-slate-900">
                            ₹{profile.ratePerKm}/km • {profile.helperAvailable ? 'Helper Included' : 'Driver Only'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Col 2: Legal & KYC Compliance */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                        <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-slate-900">{L('KYC, Permits & Safety')}</h3>
                          <p className="text-[11px] text-slate-500 font-medium">{L('RTO & Escrow Verified Docs')}</p>
                        </div>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('Driving License')}</span>
                          <span className="font-black font-mono text-slate-900">{profile.licenseNumber}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('DL Valid Till')}</span>
                          <span className="font-bold text-slate-900 font-mono">{profile.licenseExpiry || '2034-08-15'}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('Goods Permit')}</span>
                          <span className="font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            {profile.permitType === 'NATIONAL_ALL_INDIA' ? 'All-India National' : 'Maharashtra State'}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('Cargo Insurance')}</span>
                          <span className="font-mono font-bold text-slate-900">{profile.insurancePolicyNo}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('Insurance Expiry')}</span>
                          <span className="font-mono font-bold text-slate-900">{profile.insuranceValidTill || '2027-03-31'}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500 font-medium">{L('Aadhaar e-KYC')}</span>
                          <span className="font-mono font-bold text-emerald-700">XXXX-XXXX-{profile.aadhaarLast4 || '4812'} ✓</span>
                        </div>
                        <div className="flex justify-between py-1.5">
                          <span className="text-slate-500 font-medium">{L('PUC Emission')}</span>
                          <span className="font-bold text-emerald-700">{profile.pucValid ? 'Compliant ✓' : 'Pending'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Col 3: Corridors & Escrow Banking */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                        <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-slate-900">{L('Corridors & Escrow Payout')}</h3>
                          <p className="text-[11px] text-slate-500 font-medium">{L('100% Upfront Driver Advance')}</p>
                        </div>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div>
                          <span className="text-[10px] font-black uppercase text-slate-400 block mb-1.5">
                            Active Corridors (Max {profile.maxRangeKm} km)
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {profile.preferredCorridors.map((c, idx) => (
                              <span key={idx} className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="text-[10px] font-black uppercase text-slate-400 block mb-1.5">{L('Accepted Crop Tiers')}</span>
                          <div className="flex flex-wrap gap-1.5">
                            {profile.acceptedCategories.map((cat) => (
                              <span key={cat} className="text-[10px] font-black px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                                {cat === 'CAT_C' ? 'CAT C (Perishables)' : cat === 'CAT_B' ? 'CAT B (Medium)' : 'CAT A (Grains)'}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                          <span className="text-[10px] font-black uppercase text-slate-500 block">{L('Escrow Settlement Account')}</span>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Bank:</span>
                            <span className="font-bold text-slate-900">{profile.bankName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">IFSC / Acct:</span>
                            <span className="font-mono font-bold text-slate-900">{profile.ifscCode} • {profile.accountNumberMasked}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Instant UPI:</span>
                            <span className="font-mono font-black text-blue-700">{profile.upiId}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setProfileDraft(profile);
                            setProfileViewMode('EDIT_FORM');
                          }}
                          className="w-full py-2.5 rounded-xl bg-[#0f172a] hover:bg-blue-700 text-white font-black text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{L('Update Profile & Fleet Details')}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW B: FULL EDITABLE TRANSPORTER PROFILE BUILDER */}
              {profileViewMode === 'EDIT_FORM' && (
                <form onSubmit={handleSaveProfile} className="space-y-6">
                  {/* Section 1: Personal & Agency Details */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-black text-slate-900">{L('1. Personal & Transport Agency Identity')}</h3>
                        <p className="text-xs text-slate-500">{L('Shown to farmers and APMC wholesalers on dispatch confirmation')}</p>
                      </div>
                      <span className="text-[11px] font-black text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                        {L('Required')}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Full Driver / Owner Name *</label>
                        <input
                          type="text"
                          required
                          value={profileDraft.fullName}
                          onChange={(e) => setProfileDraft({ ...profileDraft, fullName: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Transport Agency / Fleet Name *</label>
                        <input
                          type="text"
                          required
                          value={profileDraft.agencyName}
                          onChange={(e) => setProfileDraft({ ...profileDraft, agencyName: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Base Hub / APMC Yard *</label>
                        <input
                          type="text"
                          required
                          value={profileDraft.baseLocation}
                          onChange={(e) => setProfileDraft({ ...profileDraft, baseLocation: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Primary Mobile (WhatsApp) *</label>
                        <input
                          type="text"
                          required
                          value={profileDraft.phone}
                          onChange={(e) => setProfileDraft({ ...profileDraft, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Emergency Alternate Contact</label>
                        <input
                          type="text"
                          value={profileDraft.altPhone}
                          onChange={(e) => setProfileDraft({ ...profileDraft, altPhone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Driving Experience (Years)</label>
                        <input
                          type="number"
                          min={0}
                          max={50}
                          value={profileDraft.experienceYears}
                          onChange={(e) => setProfileDraft({ ...profileDraft, experienceYears: Number(e.target.value) })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Professional Carrier Bio & Specialization</label>
                      <textarea
                        rows={2}
                        value={profileDraft.bio}
                        onChange={(e) => setProfileDraft({ ...profileDraft, bio: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        placeholder="Describe your cargo handling experience, corridors, and cold-chain care..."
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-black text-slate-600 uppercase mb-2">Languages Spoken</label>
                      <div className="flex flex-wrap gap-2">
                        {['Marathi', 'Hindi', 'English', 'Gujarati', 'Kannada'].map((lang) => {
                          const active = profileDraft.languages.includes(lang);
                          return (
                            <button
                              type="button"
                              key={lang}
                              onClick={() => handleToggleLanguage(lang)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#0f172a] text-white border-[#0f172a]'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {active ? '✓ ' : ''}{lang}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Vehicle & Fleet Specs */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
                    <div className="border-b border-slate-100 pb-3">
                      <h3 className="text-base font-black text-slate-900">{L('2. Vehicle, Capacity & Telematics Specs')}</h3>
                      <p className="text-xs text-slate-500">Used by AI Route Matching to assign payload-compatible farm batches</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Vehicle Category *</label>
                        <select
                          value={profileDraft.vehicleCategory}
                          onChange={(e) => setProfileDraft({ ...profileDraft, vehicleCategory: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        >
                          <option value="2-Wheeler Express">2-Wheeler Express (&lt;25 kg Samples)</option>
                          <option value="Tata Ace / Chota Hathi">Tata Ace / Chota Hathi (750 kg)</option>
                          <option value="Pickup Truck (1.5 Ton)">Pickup Truck / Bolero (1.5 Ton)</option>
                          <option value="Tata 407 / Light Truck (3 Ton)">Tata 407 / Light Commercial (3 Ton)</option>
                          <option value="Eicher 14-ft Commercial (5 Ton)">Eicher 14-ft Commercial (5 Ton)</option>
                          <option value="Reefer Cold-Chain Container (10+ Ton)">Reefer Cold-Chain Container (10+ Ton)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Vehicle Model *</label>
                        <input
                          type="text"
                          required
                          value={profileDraft.vehicleModel}
                          onChange={(e) => setProfileDraft({ ...profileDraft, vehicleModel: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">RTO Registration Number *</label>
                        <input
                          type="text"
                          required
                          value={profileDraft.vehicleNumber}
                          onChange={(e) => setProfileDraft({ ...profileDraft, vehicleNumber: e.target.value.toUpperCase() })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-black font-mono text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                          placeholder="MH-15-HG-9090"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Max Payload Capacity (kg) *</label>
                        <input
                          type="number"
                          required
                          min={20}
                          max={40000}
                          value={profileDraft.maxPayloadKg}
                          onChange={(e) => setProfileDraft({ ...profileDraft, maxPayloadKg: Number(e.target.value) })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Body & Thermal Protection</label>
                        <input
                          type="text"
                          value={profileDraft.bodyType}
                          onChange={(e) => setProfileDraft({ ...profileDraft, bodyType: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">AIS-140 GPS Unit ID</label>
                        <input
                          type="text"
                          value={profileDraft.ais140GpsId}
                          onChange={(e) => setProfileDraft({ ...profileDraft, ais140GpsId: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Standard Rate (₹ / km)</label>
                        <input
                          type="number"
                          min={5}
                          max={200}
                          value={profileDraft.ratePerKm}
                          onChange={(e) => setProfileDraft({ ...profileDraft, ratePerKm: Number(e.target.value) })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Minimum Trip Fare (₹)</label>
                        <input
                          type="number"
                          min={100}
                          value={profileDraft.minTripFareRs}
                          onChange={(e) => setProfileDraft({ ...profileDraft, minTripFareRs: Number(e.target.value) })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div className="flex items-end pb-1">
                        <label className="flex items-center gap-2.5 p-2.5 w-full rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={profileDraft.helperAvailable}
                            onChange={(e) => setProfileDraft({ ...profileDraft, helperAvailable: e.target.checked })}
                            className="w-4 h-4 accent-blue-600"
                          />
                          <span className="text-xs font-bold text-slate-800">Crate Loading Helper Available</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Section 3: KYC & Permits */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
                    <div className="border-b border-slate-100 pb-3">
                      <h3 className="text-base font-black text-slate-900">{L('3. Driving License, RTO Permits & Insurance KYC')}</h3>
                      <p className="text-xs text-slate-500">Mandatory compliance to unlock 100% upfront digital escrow advances</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Commercial Driving License No. *</label>
                        <input
                          type="text"
                          required
                          value={profileDraft.licenseNumber}
                          onChange={(e) => setProfileDraft({ ...profileDraft, licenseNumber: e.target.value.toUpperCase() })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">License Expiry Date</label>
                        <input
                          type="date"
                          value={profileDraft.licenseExpiry}
                          onChange={(e) => setProfileDraft({ ...profileDraft, licenseExpiry: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Goods Carrier Permit Scope</label>
                        <select
                          value={profileDraft.permitType}
                          onChange={(e) => setProfileDraft({ ...profileDraft, permitType: e.target.value as 'STATE_MH' | 'NATIONAL_ALL_INDIA' })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        >
                          <option value="STATE_MH">Maharashtra State Goods Permit</option>
                          <option value="NATIONAL_ALL_INDIA">All-India National Permit</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Commercial Insurance Policy No. *</label>
                        <input
                          type="text"
                          required
                          value={profileDraft.insurancePolicyNo}
                          onChange={(e) => setProfileDraft({ ...profileDraft, insurancePolicyNo: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Insurance Valid Till</label>
                        <input
                          type="date"
                          value={profileDraft.insuranceValidTill}
                          onChange={(e) => setProfileDraft({ ...profileDraft, insuranceValidTill: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Aadhaar Last 4 Digits (e-KYC)</label>
                        <input
                          type="text"
                          maxLength={4}
                          value={profileDraft.aadhaarLast4}
                          onChange={(e) => setProfileDraft({ ...profileDraft, aadhaarLast4: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 4 & 5: Corridors + Banking Escrow */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Corridors & Cargo */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                      <h3 className="text-base font-black text-slate-900 border-b border-slate-100 pb-3">
                        {L('4. Preferred Corridors & Cargo Tiers')}
                      </h3>

                      <div>
                        <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                          <span>Max Operating Radius</span>
                          <span className="font-mono text-blue-700">{profileDraft.maxRangeKm} km</span>
                        </div>
                        <input
                          type="range"
                          min={50}
                          max={1200}
                          step={10}
                          value={profileDraft.maxRangeKm}
                          onChange={(e) => setProfileDraft({ ...profileDraft, maxRangeKm: Number(e.target.value) })}
                          className="w-full accent-blue-600 cursor-pointer"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-2">Accepted Produce Tiers</label>
                        <div className="flex flex-wrap gap-2">
                          {(['CAT_C', 'CAT_B', 'CAT_A'] as CropCategory[]).map((cat) => {
                            const active = profileDraft.acceptedCategories.includes(cat);
                            return (
                              <button
                                type="button"
                                key={cat}
                                onClick={() => handleToggleCategory(cat)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                  active
                                    ? 'bg-emerald-700 text-white border-emerald-700'
                                    : 'bg-slate-50 text-slate-700 border-slate-200'
                                }`}
                              >
                                {active ? '✓ ' : ''}
                                {cat === 'CAT_C' ? 'CAT C (Perishables <48h)' : cat === 'CAT_B' ? 'CAT B (Onions/Potatoes)' : 'CAT A (Grains)'}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-black text-slate-600 uppercase mb-1.5">Operating Corridors</label>
                        <div className="flex gap-2 mb-2.5">
                          <input
                            type="text"
                            value={newCorridorInput}
                            onChange={(e) => setNewCorridorInput(e.target.value)}
                            placeholder="e.g. Satara ⇄ Pune APMC"
                            className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50 outline-none focus:ring-2 focus:ring-blue-600"
                          />
                          <button
                            type="button"
                            onClick={handleAddCorridor}
                            className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-black flex items-center gap-1 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {profileDraft.preferredCorridors.map((c) => (
                            <span key={c} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-900 border border-blue-200 text-xs font-bold">
                              {c}
                              <button
                                type="button"
                                onClick={() => handleRemoveCorridor(c)}
                                className="text-blue-600 hover:text-rose-600 cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Escrow Bank & UPI */}
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                      <h3 className="text-base font-black text-slate-900 border-b border-slate-100 pb-3">
                        {L('5. Digital Escrow Settlement (Bank & UPI)')}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Bank Name</label>
                          <input
                            type="text"
                            value={profileDraft.bankName}
                            onChange={(e) => setProfileDraft({ ...profileDraft, bankName: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50 outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Account Holder</label>
                          <input
                            type="text"
                            value={profileDraft.accountHolder}
                            onChange={(e) => setProfileDraft({ ...profileDraft, accountHolder: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-slate-50 outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Account Number</label>
                          <input
                            type="text"
                            value={profileDraft.accountNumberMasked}
                            onChange={(e) => setProfileDraft({ ...profileDraft, accountNumberMasked: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold bg-slate-50 outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">IFSC Code</label>
                          <input
                            type="text"
                            value={profileDraft.ifscCode}
                            onChange={(e) => setProfileDraft({ ...profileDraft, ifscCode: e.target.value.toUpperCase() })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold bg-slate-50 outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">Verified UPI ID (Instant Razorpay Route Advance) *</label>
                          <input
                            type="text"
                            required
                            value={profileDraft.upiId}
                            onChange={(e) => setProfileDraft({ ...profileDraft, upiId: e.target.value })}
                            placeholder="e.g. santosh.fleet@oksbi"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold bg-slate-50 outline-none focus:ring-2 focus:ring-blue-600"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Save Bar */}
                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setProfileViewMode('PROFESSIONAL_VIEW')}
                      className="px-5 py-3 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-black hover:bg-slate-50 cursor-pointer"
                    >
                      {L('Cancel')}
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-3 rounded-xl bg-[#0f172a] hover:bg-blue-700 text-white text-xs font-black shadow-lg flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>{L('Save Full Profile & View Carrier Dossier')}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* ==================== 3. AVAILABLE LOADS MARKETPLACE ==================== */}
          {activeNav === 'LOAD_BOARD' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-2 flex-wrap">
                  {(['ALL', 'CAT_C', 'CAT_B', 'CAT_A'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setLoadFilterCat(cat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer border ${
                        loadFilterCat === cat
                          ? 'bg-[#0f172a] text-white border-[#0f172a]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat === 'ALL' ? L('All Loads') : cat === 'CAT_C' ? L('CAT C (Urgent Perishable)') : cat === 'CAT_B' ? L('CAT B (Medium)') : L('CAT A (Grains)')}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={loadSearch}
                  onChange={(e) => setLoadSearch(e.target.value)}
                  placeholder={L('Search crop, origin, or APMC destination...')}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none md:w-72"
                />
              </div>

              {filteredAvailableLoads.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center space-y-2">
                  <PackageSearch className="w-10 h-10 text-slate-300 mx-auto" />
                  <h3 className="text-base font-black text-slate-800">No Open Loads Match Your Filter</h3>
                  <p className="text-xs text-slate-500">All matching loads are dispatched or try clearing filters.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {filteredAvailableLoads.map((job) => {
                    const fitsVehicle = job.weightKg <= profile.maxPayloadKg;
                    const safeMargin = job.shelfLifeHours - job.estimatedHours;
                    return (
                      <div key={job.id} className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-400 shadow-xs transition-all flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-mono text-[11px] font-black text-slate-500">#{job.tripCode}</span>
                                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${
                                  job.urgency === 'URGENT_PERISHABLE'
                                    ? 'bg-rose-50 text-rose-800 border-rose-200'
                                    : 'bg-blue-50 text-blue-800 border-blue-200'
                                }`}>
                                  {job.category} • {job.urgency === 'URGENT_PERISHABLE' ? 'Urgent Shelf-Life' : 'Standard'}
                                </span>
                              </div>
                              <h3 className="text-lg font-black text-slate-900 mt-1">{job.cropTitle}</h3>
                            </div>

                            <div className="text-right">
                              <span className="text-[10px] font-bold uppercase text-slate-400 block">100% Escrow Pay</span>
                              <span className="text-xl font-black text-emerald-700 font-mono">
                                ₹{job.upfrontAdvanceRs.toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>

                          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                            <div className="flex items-center justify-between font-bold text-slate-900">
                              <span>{job.origin}</span>
                              <span className="text-blue-600 font-mono">➔ {job.distanceKm} km ➔</span>
                              <span>{job.destination}</span>
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-slate-500">
                              <span>Farmer: {job.farmerName}</span>
                              <span>Buyer: {job.wholesalerName}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                              ✓ Shelf-Life Margin: +{safeMargin.toFixed(1)}h Safe
                            </span>
                            <span className={`px-2.5 py-1 rounded-lg border ${
                              fitsVehicle
                                ? 'bg-blue-50 text-blue-800 border-blue-200'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                            }`}>
                              {fitsVehicle ? `✓ Fits ${profile.vehicleNumber} (${job.weightKg}/${profile.maxPayloadKg} kg)` : `⚠ Heavy (${job.weightKg} kg)`}
                            </span>
                            <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                              {job.pickupWindow}
                            </span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                          <div className="text-[11px] text-slate-500 font-mono">
                            50/50 Split: ₹{job.farmerShareRs} Farmer + ₹{job.wholesalerShareRs} Buyer
                          </div>
                          <button
                            onClick={() => handleAcceptLoad(job)}
                            className="px-5 py-2.5 rounded-xl bg-[#0f172a] hover:bg-blue-700 text-white text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            <span>{L('Accept & Lock Escrow')}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ==================== 4. ACTIVE TRIPS & AIS-140 TELEMATICS ==================== */}
          {activeNav === 'ACTIVE_TRIPS' && (
            <div className="space-y-6 animate-fade-in">
              {activeTrips.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center space-y-3">
                  <Truck className="w-10 h-10 text-slate-300 mx-auto" />
                  <h3 className="text-base font-black text-slate-900">No Active Trips Currently Assigned</h3>
                  <button
                    onClick={() => setActiveNav('LOAD_BOARD')}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-black cursor-pointer"
                  >
                    Browse Farm-Gate Load Board
                  </button>
                </div>
              ) : (
                activeTrips.map((trip) => (
                  <div key={trip.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                          {trip.status.replace('_', ' ')} ({trip.progressPercent}%)
                        </span>
                        <h3 className="text-lg font-black text-slate-900">Trip #{trip.tripCode}</h3>
                        <span className="text-xs font-mono text-slate-500">· {trip.cropTitle}</span>
                      </div>

                      <div className="flex items-center gap-2.5 flex-wrap">
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(trip.origin)}&destination=${encodeURIComponent(trip.destination)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#16532b] hover:bg-green-800 text-white text-xs font-black cursor-pointer"
                        >
                          <Navigation className="w-3.5 h-3.5 text-emerald-300" />
                          <span>{L('Google Maps')}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>

                        <button
                          onClick={() => handleAdvanceTripStage(trip.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black cursor-pointer shadow-xs"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>
                            {trip.status === 'ASSIGNED'
                              ? L('Mark Arrived & Loaded')
                              : trip.status === 'PICKED_UP'
                              ? L('Start Highway Transit')
                              : L('Confirm Delivery & Release Escrow')}
                          </span>
                        </button>
                      </div>
                    </div>

                    <AiShelfLifeRouting
                      farmerLocation={trip.origin}
                      wholesalerLocation={trip.destination}
                      distanceKm={trip.distanceKm}
                      predictedShelfLifeHours={trip.shelfLifeHours}
                    />

                    <LiveTransportMap
                      farmerLocation={trip.origin}
                      wholesalerLocation={trip.destination}
                      distanceKm={trip.distanceKm}
                      farmerShareRs={trip.farmerShareRs}
                      wholesalerShareRs={trip.wholesalerShareRs}
                      tripId={trip.tripCode}
                      driverName={profile.fullName}
                      vehicleNumber={profile.vehicleNumber}
                      vehicleModel={profile.vehicleModel}
                      cargoDescription={trip.cropTitle}
                      currentSpeed={trip.speedKmh || 44}
                      cargoTemp={trip.cargoTempC || 14.8}
                    />
                  </div>
                ))
              )}
            </div>
          )}

          {/* ==================== 5. ESCROW WALLET & PAYOUT LEDGER ==================== */}
          {activeNav === 'EARNINGS' && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white rounded-2xl p-6 shadow-md space-y-2">
                  <span className="text-[11px] font-black uppercase text-blue-300 tracking-wider">{L('Total Escrow Settled')}</span>
                  <div className="text-3xl font-black font-mono">₹{totalEscrowEarned.toLocaleString('en-IN')}</div>
                  <p className="text-xs text-slate-300">{profile.upiId}</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2">
                  <span className="text-[11px] font-black uppercase text-slate-500 tracking-wider">{L('Active Locked Advances')}</span>
                  <div className="text-3xl font-black text-emerald-700 font-mono">₹{activeEscrowLocked.toLocaleString('en-IN')}</div>
                  <p className="text-xs text-slate-600 font-medium">{L('100% Upfront Driver Advance')}</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2">
                  <span className="text-[11px] font-black uppercase text-slate-500 tracking-wider">{L('Settlement Account')}</span>
                  <div className="text-lg font-black text-slate-900">{profile.bankName}</div>
                  <p className="text-xs text-slate-600 font-mono">{profile.ifscCode} • {profile.accountNumberMasked}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-base font-black text-slate-900">{L('Trip Freight Settlement Ledger')}</h3>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    {L('Zero Commission Deducted from Driver')}
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 font-black uppercase text-[10px] border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-3">{L('Trip Code')}</th>
                        <th className="px-6 py-3">{L('Route')}</th>
                        <th className="px-6 py-3">{L('Cargo')}</th>
                        <th className="px-6 py-3">{L('50/50 Split')}</th>
                        <th className="px-6 py-3">{L('Driver Advance')}</th>
                        <th className="px-6 py-3">{L('Escrow Status')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[...activeTrips, ...deliveredTrips].map((t) => (
                        <tr key={t.id} className="hover:bg-slate-50/70">
                          <td className="px-6 py-4 font-mono font-black text-slate-900">#{t.tripCode}</td>
                          <td className="px-6 py-4 font-bold text-slate-700">{t.origin} ➔ {t.destination}</td>
                          <td className="px-6 py-4 text-slate-600">{t.cropTitle}</td>
                          <td className="px-6 py-4 font-mono text-slate-500">₹{t.farmerShareRs} + ₹{t.wholesalerShareRs}</td>
                          <td className="px-6 py-4 font-mono font-black text-emerald-700">₹{t.upfrontAdvanceRs.toLocaleString('en-IN')}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                              t.status === 'DELIVERED'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {t.status === 'DELIVERED' ? L('Settled to UPI') : L('Advance Disbursed')}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 6. MULTI-CARRIER NETWORK HUB ==================== */}
          {activeNav === 'NETWORK_HUB' && (
            <LogisticsHub onNavigateToRole={onNavigateToRole} isEmbedded={true} />
          )}

        </main>
      </div>

      {/* Floating AI Assistant Button for Transporter */}
      <button
        onClick={() => setIsAiAssistantOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-slate-900 to-blue-700 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform z-40 border-2 border-white cursor-pointer"
        title="Open Fleet AI Assistant"
      >
        <Bot className="w-6 h-6 animate-pulse" />
      </button>

      <AiAssistantModal
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        role="LOGISTICS"
        userPhone={profile.phone}
        userName={profile.fullName}
        onNavigateTab={(tab) => setActiveNav((tab === 'LOADS' ? 'LOAD_BOARD' : tab) as typeof activeNav)}
        onActionExecuted={(res) => {
          if (res?.action_type === 'UPDATE_DUTY_STATUS' && res?.dutyStatus) {
            const updated = { ...profile, dutyStatus: res.dutyStatus };
            setProfile(updated);
            setProfileDraft(updated);
            try {
              localStorage.setItem(storageKey, JSON.stringify(updated));
            } catch {
              // ignore
            }
          }
        }}
      />
    </div>
  );
};

export default TransporterPanel;
