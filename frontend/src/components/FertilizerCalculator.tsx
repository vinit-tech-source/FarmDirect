import React, { useState } from 'react';
import { 
  FlaskConical, Sprout, AlertCircle, CheckCircle2, 
  HelpCircle, Sparkles, Scale, Info, ArrowRight, ShieldCheck, Zap
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface FertilizerPlan {
  crop: string;
  n_kg: number;
  p_kg: number;
  k_kg: number;
  ureaBags: number; // 45kg bags
  dapBags: number;  // 50kg bags
  mopBags: number;  // 50kg bags
  organicTons: number;
  bioFertilizers: string[];
  stageAdvice: string;
  applicationSchedule: Array<{ timing: string; split: string }>;
}

const FERTILIZER_DATABASE: Record<string, { n: number; p: number; k: number; advice: string }> = {
  'Tomato': {
    n: 120, // kg/acre per cycle
    p: 60,
    k: 60,
    advice: 'Tomatoes require high potassium during fruit setting for firm skin and vivid red color (lycopene synthesis). Apply 50% N as basal and split remaining into 2 top dressings.'
  },
  'Onion': {
    n: 100,
    p: 50,
    k: 50,
    advice: 'Onions need balanced sulfur along with potassium for pungency and thick outer dry scales. Stop all nitrogen application 20 days prior to harvest to prevent neck rot.'
  },
  'Potato': {
    n: 150,
    p: 100,
    k: 120,
    advice: 'Potatoes are heavy feeders. High phosphorus ensures rapid tuber initiation. Apply full P and K at planting; split N between planting and first earthing-up.'
  },
  'Chilli / Capsicum': {
    n: 100,
    p: 50,
    k: 50,
    advice: 'Split nitrogen in 3 equal applications at 30, 60, and 90 days after transplanting to sustain continuous flowering without flower drop.'
  },
  'Soybean': {
    n: 30,
    p: 60,
    k: 40,
    advice: 'As a legume, soybean fixes atmospheric nitrogen. Excessive chemical nitrogen hampers root nodulation. Seed treatment with Rhizobium culture is recommended.'
  },
  'Wheat': {
    n: 120,
    p: 60,
    k: 40,
    advice: 'Apply half nitrogen with full P and K at crown root initiation (21 days); apply second half nitrogen at first irrigation.'
  }
};

export const FertilizerCalculator: React.FC = () => {
  const { t } = useTranslation();

  const [crop, setCrop] = useState<string>('Tomato');
  const [acres, setAcres] = useState<number>(5);
  const [growthStage, setGrowthStage] = useState<'Basal' | 'Vegetative' | 'Flowering' | 'Maturity'>('Basal');
  const [soilDeficiency, setSoilDeficiency] = useState<'Normal' | 'Low_N' | 'Low_P' | 'Low_K'>('Normal');

  const baseValues = FERTILIZER_DATABASE[crop] || FERTILIZER_DATABASE['Tomato'];

  // Adjust for soil deficiency
  let nMultiplier = 1.0;
  let pMultiplier = 1.0;
  let kMultiplier = 1.0;

  if (soilDeficiency === 'Low_N') nMultiplier = 1.25;
  if (soilDeficiency === 'Low_P') pMultiplier = 1.25;
  if (soilDeficiency === 'Low_K') kMultiplier = 1.25;

  const totalN = Math.round(baseValues.n * acres * nMultiplier);
  const totalP = Math.round(baseValues.p * acres * pMultiplier);
  const totalK = Math.round(baseValues.k * acres * kMultiplier);

  // Commercial bag calculations:
  // DAP: 18% N, 46% P₂O₅. Total DAP needed for P = totalP / 0.46 kg -> / 50 for bags
  const dapKg = Math.round(totalP / 0.46);
  const dapBags = Math.ceil(dapKg / 50);

  // N provided by DAP = dapKg * 0.18
  const nFromDap = Math.round(dapKg * 0.18);
  const remainingN = Math.max(0, totalN - nFromDap);

  // Urea: 46% N in 45kg bag
  const ureaKg = Math.round(remainingN / 0.46);
  const ureaBags = Math.ceil(ureaKg / 45);

  // MOP: 60% K₂O in 50kg bag
  const mopKg = Math.round(totalK / 0.60);
  const mopBags = Math.ceil(mopKg / 50);

  // Organic calculation
  const fymTons = +(acres * 2.5).toFixed(1);

  return (
    <div className="space-y-6">
      
      {/* Intro Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shadow-sm shrink-0">
            <FlaskConical className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                ICAR Dosage Model
              </span>
              <h3 className="text-xl font-black text-slate-900">Smart N-P-K Fertilizer Split Calculator</h3>
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Precision commercial bag split & bio-fertilizer recommendations calibrated to crop biology, farm acreage, and soil deficiency status
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Controls on Left (5 Cols), Results on Right (7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Controls Card */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide flex items-center gap-2 border-b border-slate-200 pb-3 font-mono">
            <Scale className="w-4 h-4 text-[#16532b]" />
            Dosage Parameters
          </h4>

          {/* Crop Selector */}
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2 font-mono">
              Target Crop
            </label>
            <select
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 font-black text-slate-900 text-xs focus:ring-2 focus:ring-[#16532b] outline-none bg-slate-50 cursor-pointer"
            >
              {Object.keys(FERTILIZER_DATABASE).map(c => (
                <option key={c} value={c} className="bg-white text-slate-900">{c}</option>
              ))}
            </select>
          </div>

          {/* Land Acreage */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-wide font-mono">
                Cultivation Area
              </label>
              <span className="text-xs font-mono font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                {acres} Acres
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="0.5"
              value={acres}
              onChange={(e) => setAcres(parseFloat(e.target.value))}
              className="w-full accent-[#16532b] cursor-pointer"
            />
          </div>

          {/* Current Growth Stage */}
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2 font-mono">
              Crop Growth Stage
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'Basal', label: 'Basal / Sowing' },
                { id: 'Vegetative', label: 'Vegetative (15-30d)' },
                { id: 'Flowering', label: 'Flowering Stage' },
                { id: 'Maturity', label: 'Bulbing / Maturity' }
              ].map(st => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setGrowthStage(st.id as any)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-black transition-all border text-left cursor-pointer ${
                    growthStage === st.id
                      ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Soil Test / Deficiency */}
          <div>
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2 font-mono">
              Soil Test Status (Deficiency Adjustment)
            </label>
            <select
              value={soilDeficiency}
              onChange={(e) => setSoilDeficiency(e.target.value as any)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 font-black text-slate-900 text-xs focus:ring-2 focus:ring-[#16532b] outline-none bg-slate-50 cursor-pointer"
            >
              <option value="Normal" className="bg-white text-slate-900">Normal Soil Test (Standard N-P-K)</option>
              <option value="Low_N" className="bg-white text-slate-900">Nitrogen Deficient (+25% N required)</option>
              <option value="Low_P" className="bg-white text-slate-900">Phosphorus Deficient (+25% P required)</option>
              <option value="Low_K" className="bg-white text-slate-900">Potassium Deficient (+25% K required)</option>
            </select>
          </div>

          <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 font-medium leading-relaxed">
            🌿 <strong className="text-[#16532b]">Soil Health Tip:</strong> Apply FYM / Compost at least 15 days before sowing to establish microbial colonization before chemical fertilizers.
          </div>
        </div>

        {/* Results Card */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Pure Elemental N-P-K Summary */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-sky-50/70 p-4 rounded-2xl border border-sky-200 text-center shadow-xs">
              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-sky-800 block">Nitrogen (N)</span>
              <span className="text-3xl font-black text-sky-950 my-1 block">{totalN} kg</span>
              <span className="text-[11px] text-sky-700 font-medium">Vegetative Vigour</span>
            </div>

            <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200 text-center shadow-xs">
              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-amber-800 block">Phosphorus (P)</span>
              <span className="text-3xl font-black text-amber-950 my-1 block">{totalP} kg</span>
              <span className="text-[11px] text-amber-700 font-medium">Root & Floral Vigor</span>
            </div>

            <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 text-center shadow-xs">
              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-emerald-800 block">Potassium (K)</span>
              <span className="text-3xl font-black text-[#16532b] my-1 block">{totalK} kg</span>
              <span className="text-[11px] text-emerald-700 font-medium">Fruit Firmness &amp; Quality</span>
            </div>
          </div>

          {/* Commercial Fertilizer Bags Translation */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2 font-mono">
                <Sparkles className="w-4 h-4 text-[#16532b]" />
                Required Commercial Fertilizer Bags ({acres} Acres Total)
              </h4>
              <span className="text-xs font-mono text-slate-500">Standard Indian Bag Sizes</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {/* Urea */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black text-slate-900 block">Urea (46% N)</span>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">45 kg per bag</p>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-3xl font-black text-[#16532b]">{ureaBags}</span>
                  <span className="text-xs font-mono text-slate-500">Bags ({ureaKg} kg)</span>
                </div>
              </div>

              {/* DAP */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black text-slate-900 block">DAP (18-46-0)</span>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">50 kg per bag</p>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-3xl font-black text-[#16532b]">{dapBags}</span>
                  <span className="text-xs font-mono text-slate-500">Bags ({dapKg} kg)</span>
                </div>
              </div>

              {/* MOP */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black text-slate-900 block">MOP (60% K₂O)</span>
                  <p className="text-[11px] font-mono text-slate-500 mt-0.5">50 kg per bag</p>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-3xl font-black text-[#16532b]">{mopBags}</span>
                  <span className="text-xs font-mono text-slate-500">Bags ({mopKg} kg)</span>
                </div>
              </div>
            </div>

            {/* Organic & Bio-fertilizer Alternative Section */}
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
              <div className="flex items-center gap-2 text-amber-900 font-black text-xs mb-1.5 font-mono">
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                Organic & Bio-Fertilizer Equivalents:
              </div>
              <p className="text-xs text-amber-900 font-medium leading-relaxed">
                • <strong>Compost / Well-rotted FYM:</strong> {fymTons} Tons across {acres} acres.<br/>
                • <strong>Bio-stimulants:</strong> <em>Azotobacter</em> (Nitrogen-fixer) + <em>PSB</em> (Phosphate Solubilizer) @ 2 kg/acre for higher nutrient absorption and improved fruit Brix grade.
              </p>
            </div>

            {/* Stage-Specific Agronomic Insight */}
            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 font-medium leading-relaxed">
              💡 <strong className="text-[#16532b]">Stage Advice ({growthStage}):</strong> {baseValues.advice}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
