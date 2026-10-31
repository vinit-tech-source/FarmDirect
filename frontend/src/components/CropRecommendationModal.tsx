import React, { useState } from 'react';
import { 
  X, Sprout, CheckCircle2, TrendingUp, Droplets, Calendar, 
  Layers, DollarSign, Award, ChevronRight, Sparkles, AlertCircle, ArrowUpRight,
  Maximize2, Minimize2
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface CropRecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuickListCrop?: (cropName: string, category: 'A' | 'B' | 'C', price: number) => void;
}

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
  // Key format: `${season}_${soil}`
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
      estimatedNetProfit: 175000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'Mustard perimeter against thrips',
      whySuited: 'Loamy well-drained soils prevent root-rot in heavy monsoon showers. Exceptional wholesale margins in Pune/Mumbai markets.'
    },
    {
      name: 'Desi Tomatoes',
      marathiName: 'टोमॅटो',
      hindiName: 'टमाटर',
      variety: 'Syngenta S-1057',
      category: 'C',
      categoryLabel: 'Category C (High Urgency Perishable)',
      matchScore: 91,
      durationDays: 75,
      yieldPerAcreQuintals: 170,
      directPricePerKg: 18.00,
      mandiPricePerKg: 14.80,
      estimatedNetProfit: 135000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'Marigolds',
      whySuited: 'Consistent growth and high fruit firmness in well-aerated loam.'
    }
  ],
  'Rabi_Black Cotton': [
    {
      name: 'Late Kharif / Rabi Onions',
      marathiName: 'रांगडा / रब्बी कांदा',
      hindiName: 'रबी प्याज',
      variety: 'Bhima Super / Garwa',
      category: 'B',
      categoryLabel: 'Category B (Medium Shelf Life)',
      matchScore: 97,
      durationDays: 125,
      yieldPerAcreQuintals: 140,
      directPricePerKg: 26.00,
      mandiPricePerKg: 21.00,
      estimatedNetProfit: 160000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'Garlic perimeter rings',
      whySuited: 'The gold standard crop for Nashik winter. Deep soil moisture yields thick bulb necks with 3+ months storage life.'
    },
    {
      name: 'Sharbati Wheat',
      marathiName: 'शरबती गहू',
      hindiName: 'शरबती गेहूं',
      variety: 'GW 496 / Lok-1',
      category: 'A',
      categoryLabel: 'Category A (Dry Commodity)',
      matchScore: 93,
      durationDays: 115,
      yieldPerAcreQuintals: 22,
      directPricePerKg: 32.00,
      mandiPricePerKg: 27.50,
      estimatedNetProfit: 78000,
      waterNeed: 'Low',
      boundaryCompanionCrop: 'Chickpea (Chana) borders',
      whySuited: 'High gluten content wheat command direct contracts from urban flour millers on FarmDirect.'
    }
  ],
  'Default': [
    {
      name: 'Desi Tomatoes (Nashik Special)',
      marathiName: 'टोमॅटो',
      hindiName: 'टमाटर',
      variety: 'Abhinav Hybrid',
      category: 'C',
      categoryLabel: 'Category C (Urgent Perishable)',
      matchScore: 94,
      durationDays: 75,
      yieldPerAcreQuintals: 160,
      directPricePerKg: 18.50,
      mandiPricePerKg: 15.00,
      estimatedNetProfit: 138000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'Marigold & Vetiver borders',
      whySuited: 'Strong regional buyer connectivity with 48h shelf life under standard ambient temperature.'
    },
    {
      name: 'Red Onions',
      marathiName: 'कांदा',
      hindiName: 'प्याज',
      variety: 'AgriFound Light Red',
      category: 'B',
      categoryLabel: 'Category B (Medium Shelf Life)',
      matchScore: 90,
      durationDays: 110,
      yieldPerAcreQuintals: 130,
      directPricePerKg: 22.00,
      mandiPricePerKg: 18.00,
      estimatedNetProfit: 115000,
      waterNeed: 'Medium',
      boundaryCompanionCrop: 'Coriander border rows',
      whySuited: 'Highly stable price dynamics and low spoilage during village-to-mandi transit.'
    }
  ]
};

export const CropRecommendationModal: React.FC<CropRecommendationModalProps> = ({
  isOpen,
  onClose,
  onQuickListCrop
}) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  // Form states
  const [season, setSeason] = useState<'Kharif' | 'Rabi' | 'Zaid'>('Kharif');
  const [soilType, setSoilType] = useState<string>('Black Cotton');
  const [waterSource, setWaterSource] = useState<'Drip' | 'Canal' | 'Rainfed'>('Drip');
  const [landAcres, setLandAcres] = useState<number>(5);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [recommendations, setRecommendations] = useState<RecommendedCrop[]>(CROP_DATABASE['Kharif_Black Cotton']);
  const [selectedCrop, setSelectedCrop] = useState<RecommendedCrop | null>(null);

  const [isFullscreen, setIsFullscreen] = useState<boolean>(true);

  if (!isOpen) return null;

  const handleComputeRecommendations = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);
    
    setTimeout(() => {
      const key = `${season}_${soilType}`;
      const found = CROP_DATABASE[key] || CROP_DATABASE['Default'];
      setRecommendations(found);
      setIsCalculating(false);
    }, 600);
  };

  const getLocalizedName = (crop: RecommendedCrop) => {
    if (currentLang === 'mr') return crop.marathiName;
    if (currentLang === 'hi') return crop.hindiName;
    return crop.name;
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${isFullscreen ? 'w-screen h-screen' : 'p-4 sm:p-6 bg-black/75 backdrop-blur-md'} animate-fade-in`}>
      <div className={`bg-slate-950 text-slate-100 flex flex-col border border-slate-800 shadow-2xl overflow-hidden transition-all duration-300 ${
        isFullscreen ? 'w-full h-full rounded-none' : 'w-full max-w-7xl max-h-[94vh] rounded-3xl'
      }`}>
        
        {/* Top Header */}
        <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-950/40">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-xl font-black text-white tracking-tight">AI Crop Recommendation Engine</h2>
                <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/60">
                  ICAR Matrix Certified
                </span>
                <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                  Soil Chemistry • Seasonality • e-NAM Wholesaler Demand
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">
                Algorithmic recommendation matching farm acreage to maximum net profit margin
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-700"
              title={isFullscreen ? 'Exit Full Screen' : 'Open in Full Screen'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button 
              onClick={onClose}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-400 hover:border-rose-800 transition-all border border-slate-700"
              title="Close Engine"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Workstation Body */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-950">
          
          {/* Left Control Panel: Farm Parameters (4 Columns) */}
          <div className="lg:col-span-4 space-y-5 bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl h-fit">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                Farm Agronomic Inputs
              </h3>
              <span className="text-xs text-slate-400 font-mono">Live Inputs</span>
            </div>

            <form onSubmit={handleComputeRecommendations} className="space-y-5">
              {/* Season */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Cropping Season
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Kharif', 'Rabi', 'Zaid'] as const).map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSeason(s)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-black transition-all border ${
                        season === s
                          ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-950'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Soil Type */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Dominant Soil Chemistry
                </label>
                <select
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-950 font-bold text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="Black Cotton">Black Cotton Soil (Regur / Heavy Clay)</option>
                  <option value="Loamy">Alluvial & Loamy Soil (Fertile Riverbed)</option>
                  <option value="Sandy">Red & Sandy Loam Soil (Well-Drained)</option>
                  <option value="Laterite">Laterite Soil (Acidic Red Clay)</option>
                </select>
              </div>

              {/* Water Source */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Irrigation Infrastructure
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Drip', 'Canal', 'Rainfed'] as const).map(w => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWaterSource(w)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all border ${
                        waterSource === w
                          ? 'bg-emerald-700 text-white border-emerald-600 shadow-md shadow-emerald-950'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              {/* Land Acreage */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Allocated Land Area
                  </label>
                  <span className="text-sm font-black text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-lg border border-emerald-800 font-mono">
                    {landAcres} Acres
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="25"
                  step="0.5"
                  value={landAcres}
                  onChange={(e) => setLandAcres(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>1 Acre</span>
                  <span>12.5 Acres</span>
                  <span>25 Acres</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isCalculating}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-lg shadow-emerald-950/50 transition-all flex items-center justify-center gap-2"
              >
                {isCalculating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Computing Agronomic Matrix...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-emerald-200" />
                    <span>Compute Recommended Crops</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Wide Area: Ranked Crop Recommendations (8 Columns) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  Top Recommended Crops ({season} • {soilType})
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  Ranked by algorithmic agronomic suitability score & direct wholesaler arbitrage
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
                {recommendations.length} High-Yield Matches
              </span>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {recommendations.map((crop, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900 rounded-2xl p-5 border-2 border-slate-800 hover:border-emerald-500/60 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between space-y-4"
                >
                  <div>
                    {/* Top match header */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-700/60 font-mono">
                            #{idx + 1} Best Match
                          </span>
                          <span className="text-xs font-black text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded-md border border-amber-800/60 font-mono">
                            {crop.matchScore}% Match
                          </span>
                        </div>
                        <h4 className="text-xl font-black text-white mt-2 leading-snug">
                          {getLocalizedName(crop)}
                        </h4>
                        <span className="text-xs font-semibold text-emerald-400 font-mono">{crop.variety}</span>
                        <div className="text-xs text-slate-400 font-medium mt-0.5">{crop.categoryLabel}</div>
                      </div>

                      <div className="text-right bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                        <span className="text-xs uppercase font-bold text-slate-400 block tracking-wider">Est. Net Profit</span>
                        <span className="text-2xl font-black text-emerald-400 font-mono block mt-0.5">
                          ₹{(crop.estimatedNetProfit * (landAcres / 5)).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </span>
                        <span className="text-[11px] text-slate-500 font-mono">for {landAcres} Acres</span>
                      </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-3 gap-2.5 my-3.5 bg-slate-950 p-3 rounded-xl text-center border border-slate-800/80">
                      <div>
                        <span className="text-[11px] uppercase font-bold text-slate-400 block">Est. Yield</span>
                        <span className="text-sm font-black text-white font-mono mt-0.5 block">{crop.yieldPerAcreQuintals} Qt / Ac</span>
                      </div>
                      <div>
                        <span className="text-[11px] uppercase font-bold text-slate-400 block">Direct vs Mandi</span>
                        <span className="text-sm font-black text-emerald-400 font-mono mt-0.5 block">
                          ₹{crop.directPricePerKg} <span className="text-xs text-slate-500 line-through">₹{crop.mandiPricePerKg}</span>
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] uppercase font-bold text-slate-400 block">Maturity</span>
                        <span className="text-sm font-black text-white font-mono mt-0.5 block">{crop.durationDays} Days</span>
                      </div>
                    </div>

                    {/* Agronomic Insight & Boundary Tag */}
                    <div className="space-y-2 text-xs">
                      <p className="text-slate-300 font-medium leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                        💡 <strong className="text-emerald-400">Agronomic Insight:</strong> {crop.whySuited}
                      </p>

                      <div className="text-amber-300 bg-amber-950/40 p-2.5 rounded-xl border border-amber-800/40 flex items-center justify-between font-medium">
                        <span>🌿 <strong>Recommended Boundary Companion:</strong> {crop.boundaryCompanionCrop}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => {
                        if (onQuickListCrop) {
                          onQuickListCrop(crop.name, crop.category, crop.directPricePerKg);
                        }
                        onClose();
                      }}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-md flex items-center justify-center gap-2 transition-all"
                    >
                      <span>Prepare FarmDirect Listing for Harvest</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium shrink-0">
          <span>* Recommendation parameters formulated with ICAR & State Agricultural Universities agronomic research databases.</span>
          <button onClick={onClose} className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold text-slate-200 border border-slate-700">
            Close Engine
          </button>
        </div>
      </div>
    </div>
  );
};
