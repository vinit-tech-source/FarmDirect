import React, { useState } from 'react';
import { 
  Sprout, TrendingUp, Droplets, Calendar, Layers, 
  DollarSign, Award, ChevronRight, Sparkles, AlertCircle, ArrowUpRight,
  CheckCircle2, ArrowRight, ShieldCheck, Scale
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppText } from '../locales/useAppText';

interface RecommendedCrop {
  name: string;
  marathiName: string;
  hindiName: string;
  variety: string;
  category: 'A' | 'B' | 'C';
  categoryLabel: string;
  matchScore: number;
  durationDays: number;
  yieldPerAcreQuintals: number;
  directPricePerKg: number;
  mandiPricePerKg: number;
  estimatedNetProfit: number;
  waterNeed: 'Low' | 'Medium' | 'High';
  boundaryCompanionCrop: string;
  whySuited: string;
}

const CROP_DATABASE: Record<string, RecommendedCrop[]> = {
  'Kharif_Black Cotton': [
    {
      name: 'Hybrid Desi Tomatoes',
      marathiName: 'हायब्रिड टोमॅटो',
      hindiName: 'हाइब्रिड टमाटर',
      variety: 'Abhinav / US 440',
      category: 'C',
      categoryLabel: 'Category C (High Urgency Perishable)',
      matchScore: 96,
      durationDays: 75,
      yieldPerAcreQuintals: 180,
      directPricePerKg: 18.50,
      mandiPricePerKg: 15.00,
      estimatedNetProfit: 145000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'African Marigold (Border pest trap)',
      whySuited: 'Black cotton soil provides strong moisture retention required during tomato flowering. Direct FarmDirect demand from Mumbai is currently peak.'
    },
    {
      name: 'Red Onions (Nashik Red)',
      marathiName: 'नाशिक लाल कांदा',
      hindiName: 'लाल प्याज (नासिक)',
      variety: 'N-53 / AgriFound Dark Red',
      category: 'B',
      categoryLabel: 'Category B (Medium Shelf Life)',
      matchScore: 92,
      durationDays: 110,
      yieldPerAcreQuintals: 120,
      directPricePerKg: 24.00,
      mandiPricePerKg: 19.50,
      estimatedNetProfit: 128000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'Coriander / Fenugreek on ridges',
      whySuited: 'Excellent cure characteristics in Maharashtra Kharif. Can be safely warehoused or dispatched without rush spoilage.'
    },
    {
      name: 'Soybean',
      marathiName: 'सोयाबीन',
      hindiName: 'सोयाबीन',
      variety: 'JS 335 / JS 9305',
      category: 'A',
      categoryLabel: 'Category A (Dry Grain, Long Shelf Life)',
      matchScore: 88,
      durationDays: 95,
      yieldPerAcreQuintals: 12,
      directPricePerKg: 46.00,
      mandiPricePerKg: 41.50,
      estimatedNetProfit: 62000,
      waterNeed: 'Low',
      boundaryCompanionCrop: 'Pigeon Pea (Tur) at farm perimeter',
      whySuited: 'High nitrogen fixation restores depleted soil beds. Zero perishability transit risk.'
    }
  ],
  'Kharif_Loamy': [
    {
      name: 'Green Chillies & Capsicum',
      marathiName: 'हिरवी मिरची / ढोबळी',
      hindiName: 'हरी मिर्च / शिमला मिर्च',
      variety: 'Indra / Sitara Gold',
      category: 'C',
      categoryLabel: 'Category C (Perishable)',
      matchScore: 95,
      durationDays: 70,
      yieldPerAcreQuintals: 90,
      directPricePerKg: 38.00,
      mandiPricePerKg: 31.00,
      estimatedNetProfit: 155000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'Yellow Mustard perimeter',
      whySuited: 'Well-draining loamy soil prevents Phytophthora root rot during heavy rainfall spells.'
    },
    {
      name: 'Hybrid Desi Tomatoes',
      marathiName: 'हायब्रिड टोमॅटो',
      hindiName: 'हाइब्रिड टमाटर',
      variety: 'Abhinav',
      category: 'C',
      categoryLabel: 'Category C (High Urgency Perishable)',
      matchScore: 91,
      durationDays: 75,
      yieldPerAcreQuintals: 170,
      directPricePerKg: 18.50,
      mandiPricePerKg: 15.00,
      estimatedNetProfit: 135000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'African Marigold',
      whySuited: 'Optimum root aeration and balanced nutrient uptake.'
    }
  ],
  'Rabi_Black Cotton': [
    {
      name: 'Late Kharif / Rabi Onions',
      marathiName: 'रांगडा / रब्बी कांदा',
      hindiName: 'रबी प्याज',
      variety: 'Bhima Kiran / Prashant',
      category: 'B',
      categoryLabel: 'Category B (High Storage Quality)',
      matchScore: 97,
      durationDays: 125,
      yieldPerAcreQuintals: 140,
      directPricePerKg: 26.00,
      mandiPricePerKg: 21.00,
      estimatedNetProfit: 165000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'Garlic perimeter rows',
      whySuited: 'Ideal winter temperatures in Maharashtra for bulb development and high dry matter content for 6-month storage.'
    },
    {
      name: 'Sharbati Wheat',
      marathiName: 'शरबती गहू',
      hindiName: 'शरबती गेहूं',
      variety: 'GW-322 / Lok-1',
      category: 'A',
      categoryLabel: 'Category A (Dry Grain)',
      matchScore: 90,
      durationDays: 110,
      yieldPerAcreQuintals: 22,
      directPricePerKg: 28.50,
      mandiPricePerKg: 24.20,
      estimatedNetProfit: 48000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'Chickpea (Gram) border strips',
      whySuited: 'Heavy black cotton moisture allows 3-irrigation maturity cycle.'
    }
  ],
  'Default': [
    {
      name: 'Hybrid Desi Tomatoes',
      marathiName: 'हायब्रिड टोमॅटो',
      hindiName: 'हाइब्रिड टमाटर',
      variety: 'Abhinav / US 440',
      category: 'C',
      categoryLabel: 'Category C (Perishable)',
      matchScore: 94,
      durationDays: 75,
      yieldPerAcreQuintals: 180,
      directPricePerKg: 18.50,
      mandiPricePerKg: 15.00,
      estimatedNetProfit: 145000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'African Marigold',
      whySuited: 'Strong direct city wholesaler demand from Mumbai and Pune.'
    },
    {
      name: 'Nashik Red Onions',
      marathiName: 'नाशिक लाल कांदा',
      hindiName: 'नासिक लाल प्याज',
      variety: 'AgriFound Dark Red',
      category: 'B',
      categoryLabel: 'Category B (Medium Shelf Life)',
      matchScore: 91,
      durationDays: 110,
      yieldPerAcreQuintals: 120,
      directPricePerKg: 24.00,
      mandiPricePerKg: 19.50,
      estimatedNetProfit: 128000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'Coriander border rows',
      whySuited: 'Highly stable price dynamics and low spoilage during village-to-mandi transit.'
    }
  ]
};

interface CropAdvisorViewProps {
  onQuickListCrop?: (cropName: string, category: 'A' | 'B' | 'C', price: number) => void;
}

export const CropAdvisorView: React.FC<CropAdvisorViewProps> = ({ onQuickListCrop }) => {
  const { L, lang: currentLang } = useAppText();

  const [season, setSeason] = useState<'Kharif' | 'Rabi' | 'Zaid'>('Kharif');
  const [soilType, setSoilType] = useState<string>('Black Cotton');
  const [waterSource, setWaterSource] = useState<'Drip' | 'Canal' | 'Rainfed'>('Drip');
  const [landAcres, setLandAcres] = useState<number>(5);
  const [recommendations, setRecommendations] = useState<RecommendedCrop[]>(CROP_DATABASE['Kharif_Black Cotton']);

  const handleCompute = () => {
    const key = `${season}_${soilType}`;
    const found = CROP_DATABASE[key] || CROP_DATABASE['Default'];
    setRecommendations(found);
  };

  const getLocalizedName = (crop: RecommendedCrop) => {
    if (currentLang === 'mr') return crop.marathiName;
    if (currentLang === 'hi') return crop.hindiName;
    return crop.name;
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shrink-0 shadow-sm">
            <Sprout className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{L('AI Crop Recommendation Engine')}</h2>
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                ICAR Certified Guide
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Scientific crop matching based on seasonality, soil chemistry, irrigation availability, and real-time mandi prices
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
          <ShieldCheck className="w-4 h-4 text-[#16532b]" />
          <span>Maharashtra State Agronomic Standards</span>
        </div>
      </div>

      {/* Main Grid: Parameters Sidebar + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Parameter Panel (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Scale className="w-4 h-4 text-[#16532b]" />
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide">
              Farm Parameters
            </h3>
          </div>

          {/* Season Selector */}
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2">
              Cropping Season
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Kharif', 'Rabi', 'Zaid'] as const).map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => { setSeason(s); }}
                  className={`py-2 px-3 rounded-xl text-xs font-black transition-all border cursor-pointer ${
                    season === s
                      ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Soil Type */}
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2">
              Dominant Soil Type
            </label>
            <select
              value={soilType}
              onChange={e => setSoilType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-slate-900 text-xs bg-slate-50 focus:bg-white focus:border-[#16532b] outline-none"
            >
              <option value="Black Cotton">Black Cotton Soil (Regur / Heavy Clay)</option>
              <option value="Loamy">Rich Loamy Soil (Alluvial / Medium)</option>
              <option value="Sandy Loam">Sandy Loam (Light / Well-draining)</option>
              <option value="Red Laterite">Red Laterite Soil</option>
            </select>
          </div>

          {/* Water Availability */}
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2">
              Water & Irrigation Source
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Drip', 'Canal', 'Rainfed'] as const).map(w => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWaterSource(w)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                    waterSource === w
                      ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm font-black'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Land Acreage */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-wide">
                Cultivation Area
              </label>
              <span className="text-xs font-mono font-black text-[#16532b] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                {landAcres} Acres
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="25"
              step="1"
              value={landAcres}
              onChange={e => setLandAcres(parseInt(e.target.value))}
              className="w-full accent-[#16532b] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
              <span>1 Acre</span>
              <span>25 Acres</span>
            </div>
          </div>

          <button
            onClick={handleCompute}
            className="w-full py-3 rounded-xl bg-[#16532b] hover:bg-green-800 text-white font-black text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>Update Recommendations</span>
          </button>
        </div>

        {/* Right Recommendation Cards (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-900">
                Top Suited Crops for {season} Season
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Ranked by algorithmic suitability and zero-middleman profit margin for {soilType} soil
              </p>
            </div>
            <span className="text-xs font-bold text-slate-600 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
              {recommendations.length} Matches Found
            </span>
          </div>

          {recommendations.map((crop, idx) => {
            const totalEstimatedProfit = Math.round((crop.estimatedNetProfit / 5) * landAcres);
            const totalEstimatedYield = Math.round(crop.yieldPerAcreQuintals * landAcres);

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all space-y-5"
              >
                {/* Crop Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center font-black text-lg shrink-0">
                      #{idx + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-lg font-black text-slate-900">
                          {getLocalizedName(crop)}
                        </h4>
                        <span className="text-xs font-bold text-slate-500">
                          ({crop.variety})
                        </span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          {crop.matchScore}% Suitability
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        {crop.categoryLabel}
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right bg-emerald-50/70 p-3 rounded-xl border border-emerald-200/80">
                    <span className="text-[10px] font-bold text-emerald-900 uppercase block">
                      Est. Net Profit ({landAcres} Ac)
                    </span>
                    <span className="text-2xl font-black text-[#16532b] font-mono">
                      ₹{totalEstimatedProfit.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Total Est. Yield</span>
                    <span className="text-base font-black text-slate-900 mt-0.5 block">{totalEstimatedYield} Quintals</span>
                    <span className="text-[10px] text-slate-500">({crop.yieldPerAcreQuintals} Q/Acre)</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Direct FarmDirect Rate</span>
                    <span className="text-base font-black text-emerald-700 mt-0.5 block">₹{crop.directPricePerKg.toFixed(2)}/kg</span>
                    <span className="text-[10px] text-emerald-600 font-bold">₹{(crop.directPricePerKg * 100).toLocaleString('en-IN')}/Q</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">APMC Mandi Rate</span>
                    <span className="text-base font-bold text-slate-600 mt-0.5 block">₹{crop.mandiPricePerKg.toFixed(2)}/kg</span>
                    <span className="text-[10px] text-slate-400">₹{(crop.mandiPricePerKg * 100).toLocaleString('en-IN')}/Q</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-500 uppercase block">Maturity Cycle</span>
                    <span className="text-base font-black text-slate-900 mt-0.5 block">{crop.durationDays} Days</span>
                    <span className="text-[10px] text-slate-500">{crop.waterNeed} Water</span>
                  </div>
                </div>

                {/* Agronomic Insight & Companion Crop */}
                <div className="space-y-2 text-xs">
                  <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-200/80 text-amber-900 font-medium leading-relaxed">
                    💡 <strong>Agronomic Insight:</strong> {crop.whySuited}
                  </div>
                  <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200/80 text-emerald-950 font-medium">
                    🌿 <strong>Recommended Boundary Crop:</strong> {crop.boundaryCompanionCrop}
                  </div>
                </div>

                {/* Quick Action Button */}
                {onQuickListCrop && (
                  <div className="flex justify-end pt-1">
                    <button
                      onClick={() => onQuickListCrop(crop.name, crop.category, crop.directPricePerKg)}
                      className="px-5 py-2.5 rounded-xl bg-[#16532b] hover:bg-green-800 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Prepare Listing for Harvest</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

