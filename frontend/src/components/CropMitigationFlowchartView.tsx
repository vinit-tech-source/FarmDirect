import React, { useState, useEffect } from 'react';
import { 
  GitFork, ArrowDown, ArrowRight, AlertTriangle, CheckCircle2, 
  MapPin, Factory, Truck, Sparkles, Clock, Compass, ShieldAlert
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { api } from '../api';

interface CropMitigationFlowchartViewProps {
  onOpenNearbyMarkets?: () => void;
  targetCrop?: {
    cropName: string;
    f0Score: number;
    category: string;
    hoursSinceHarvest: number;
  };
}

export const CropMitigationFlowchartView: React.FC<CropMitigationFlowchartViewProps> = ({
  onOpenNearbyMarkets,
  targetCrop
}) => {
  const { t } = useTranslation();

  const [activeScenario, setActiveScenario] = useState<'GRADE_A_SOLD' | 'LOW_GRADE' | 'UNSOLD_TIMEOUT'>('UNSOLD_TIMEOUT');
  const [apiResult, setApiResult] = useState<{
    requires_fallback: boolean;
    reason: string;
    recommended_action: string;
  } | null>(null);

  useEffect(() => {
    let f0 = 88;
    let cat = 'CAT_C';
    let hours = 12;
    let cropName = 'Tomato';

    if (targetCrop) {
      f0 = targetCrop.f0Score;
      cat = targetCrop.category;
      hours = targetCrop.hoursSinceHarvest;
      cropName = targetCrop.cropName;
      if (f0 < 80) setActiveScenario('LOW_GRADE');
      else if (hours > 36) setActiveScenario('UNSOLD_TIMEOUT');
      else setActiveScenario('GRADE_A_SOLD');
    } else {
      if (activeScenario === 'GRADE_A_SOLD') { f0 = 92; hours = 14; }
      else if (activeScenario === 'LOW_GRADE') { f0 = 72; hours = 10; }
      else if (activeScenario === 'UNSOLD_TIMEOUT') { f0 = 88; hours = 38; }
    }

    api.evaluateMitigation({
      crop_name: cropName,
      f0_score: f0,
      category: cat,
      hours_since_harvest: hours
    }).then(res => {
      setApiResult(res);
    }).catch(() => {
      // Fallback
    });
  }, [activeScenario, targetCrop]);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0 shadow-sm">
            <GitFork className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Sub-Optimal & Unsold Crop Mitigation Engine</h2>
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                Decision Tree Flowchart
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Algorithmic fallback routing when produce quality drops below wholesale threshold or remains unsold past freshness window
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
          <Clock className="w-4 h-4 text-amber-600" />
          <span>Freshness Decay Formula: <strong>F(t) = F₀ · e^(-λt)</strong></span>
        </div>
      </div>

      {/* Simulation Scenario Switcher */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span className="text-xs font-black text-slate-800 uppercase tracking-wide">
            Test Examiner Simulation Scenario:
          </span>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setActiveScenario('GRADE_A_SOLD')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all border cursor-pointer ${
              activeScenario === 'GRADE_A_SOLD'
                ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Case 1: Grade A (F₀ ≥ 80%) & Sold
          </button>

          <button
            onClick={() => setActiveScenario('LOW_GRADE')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all border cursor-pointer ${
              activeScenario === 'LOW_GRADE'
                ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Case 2: Sub-Optimal Quality (F₀ &lt; 80%)
          </button>

          <button
            onClick={() => setActiveScenario('UNSOLD_TIMEOUT')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all border cursor-pointer ${
              activeScenario === 'UNSOLD_TIMEOUT'
                ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Case 3: Unsold Produce Timeout (Δt &gt; 36h)
          </button>
        </div>
      </div>

      {/* Engine Verdict Banner */}
      {apiResult && (
        <div className={`p-4 rounded-2xl border flex items-center justify-between text-xs font-bold ${
          apiResult.requires_fallback 
            ? 'bg-amber-50 text-amber-900 border-amber-300' 
            : 'bg-emerald-50 text-emerald-900 border-emerald-300'
        }`}>
          <div className="flex items-center gap-2.5">
            <ShieldAlert className={`w-4 h-4 shrink-0 ${apiResult.requires_fallback ? 'text-amber-700' : 'text-emerald-700'}`} />
            <span>
              <strong>Mitigation Engine Evaluation:</strong> {apiResult.reason}
            </span>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase shrink-0 border ${
            apiResult.requires_fallback 
              ? 'bg-amber-200 text-amber-900 border-amber-400' 
              : 'bg-emerald-200 text-emerald-900 border-emerald-400'
          }`}>
            {apiResult.recommended_action}
          </span>
        </div>
      )}

      {/* Interactive Flowchart Diagram */}
      <div className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-200 shadow-sm space-y-6 max-w-4xl mx-auto">
        
        {/* Level 1: Harvest & AI Grading Input */}
        <div className="flex flex-col items-center">
          <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl border-2 border-slate-700 shadow-md text-center max-w-lg w-full">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block font-mono">Input Stage</span>
            <h4 className="font-black text-base text-white mt-1">Farmer Harvests & Uploads Crop Photo</h4>
            <p className="text-xs text-slate-300 font-medium mt-0.5">YOLOv8 Edge Computer Vision Runs Multi-Factor Surface & Color Analysis</p>
          </div>
          <ArrowDown className="w-6 h-6 text-[#16532b] my-2 animate-bounce" />
        </div>

        {/* Level 2: Decision Gate 1 */}
        <div className="flex flex-col items-center">
          <div className={`px-8 py-5 rounded-2xl border-2 text-center max-w-xl w-full transition-all shadow-md ${
            activeScenario === 'LOW_GRADE'
              ? 'bg-amber-50 border-amber-500 ring-4 ring-amber-100'
              : 'bg-slate-50 border-slate-300'
          }`}>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block font-mono">Algorithmic Decision Gate 1</span>
            <h4 className="font-black text-base text-slate-900 mt-1">
              Is Initial Quality Score F₀ ≥ 80% (Grade A)?
            </h4>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Evaluated via YOLOv8 defect bounding boxes, skin micro-ruptures, and spectral color ripeness.
            </p>
          </div>
        </div>

        {/* Level 3: Dual Branch (Passed vs Sub-optimal) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-2">
          
          {/* Branch Left: Passed F₀ >= 80% */}
          <div className="space-y-4 flex flex-col items-center">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-100 px-4 py-1.5 rounded-full border border-emerald-300 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              YES (F₀ ≥ 80% Premium Grade)
            </div>

            <div className={`w-full p-5 rounded-2xl border-2 text-center transition-all ${
              activeScenario === 'GRADE_A_SOLD' || activeScenario === 'UNSOLD_TIMEOUT'
                ? 'bg-emerald-50/70 border-emerald-500 shadow-md'
                : 'bg-slate-50 border-slate-200 opacity-40'
            }`}>
              <span className="text-xs font-bold uppercase text-emerald-800 tracking-wider block font-mono">Standard Marketplace</span>
              <h5 className="font-black text-sm text-slate-900 mt-1">Listed for Direct Wholesale</h5>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Exposed to verified city wholesalers (Mumbai, Pune) with 50/50 logistics escrow.
              </p>
            </div>

            <ArrowDown className="w-5 h-5 text-slate-400 my-0.5" />

            {/* Sub-Decision: Sold in Freshness Window? */}
            <div className={`w-full p-5 rounded-2xl border-2 text-center transition-all ${
              activeScenario === 'UNSOLD_TIMEOUT'
                ? 'bg-rose-50 border-rose-500 shadow-md'
                : activeScenario === 'GRADE_A_SOLD'
                ? 'bg-emerald-50 border-emerald-500 shadow-md'
                : 'bg-slate-50 border-slate-200 opacity-40'
            }`}>
              <span className="text-xs font-bold uppercase text-slate-500 tracking-wider block font-mono">Algorithmic Decision Gate 2</span>
              <h5 className="font-black text-sm text-slate-900 mt-1">
                Sold within Freshness Window (Δt &lt; 36 Hours)?
              </h5>
              <p className="text-xs text-slate-500 mt-1 font-mono">
                Decay Formula: F(t) = F₀ · e^(-λt)
              </p>
            </div>

            {/* Outcome A: Sold Successfully */}
            <div className={`w-full p-5 rounded-2xl border-2 text-center transition-all ${
              activeScenario === 'GRADE_A_SOLD'
                ? 'bg-[#16532b] text-white border-[#16532b] shadow-lg scale-102'
                : 'bg-slate-50 border-slate-200 text-slate-400 opacity-30'
            }`}>
              <div className="flex items-center justify-center gap-2 text-sm font-black">
                <Truck className="w-5 h-5 text-emerald-300" />
                Deal Confirmed & Escrow Locked
              </div>
              <p className="text-xs mt-1 text-emerald-100 font-medium">
                100% Upfront Driver Advance + 50/50 Split Applied automatically
              </p>
            </div>
          </div>

          {/* Branch Right: Sub-Optimal or Timeout */}
          <div className="space-y-4 flex flex-col items-center">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-800 bg-rose-100 px-4 py-1.5 rounded-full border border-rose-300 shadow-sm">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              NO (F₀ &lt; 80%) OR Timeout (&gt;36h Unsold)
            </div>

            <div className={`w-full p-6 rounded-2xl border-2 text-center transition-all ${
              activeScenario === 'LOW_GRADE' || activeScenario === 'UNSOLD_TIMEOUT'
                ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-xl'
                : 'bg-slate-50 border-slate-200 opacity-40'
            }`}>
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-950/10 inline-block mb-1.5">
                Emergency Fallback Triggered
              </span>
              <h5 className="font-black text-base">Nearby Alternate Market Recommender</h5>
              <p className="text-xs font-bold mt-1 leading-relaxed">
                Crops with thermal or spoilage risk are hidden from distant wholesale and automatically rerouted locally!
              </p>
            </div>

            <ArrowDown className="w-5 h-5 text-amber-500 my-0.5" />

            {/* Level 4: 3 Local Re-Routing Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                <MapPin className="w-5 h-5 text-[#16532b] mx-auto mb-1.5" />
                <span className="text-xs font-black text-slate-900 block">Nearby APMC</span>
                <span className="text-[11px] text-slate-500 font-mono block mt-0.5">&lt;18 km Transit</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                <Factory className="w-5 h-5 text-teal-700 mx-auto mb-1.5" />
                <span className="text-xs font-black text-slate-900 block">Processing Plant</span>
                <span className="text-[11px] text-slate-500 font-mono block mt-0.5">Puree / Dehydration</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                <Truck className="w-5 h-5 text-amber-700 mx-auto mb-1.5" />
                <span className="text-xs font-black text-slate-900 block">Village Tempo</span>
                <span className="text-[11px] text-slate-500 font-mono block mt-0.5">Quick Local Sell</span>
              </div>
            </div>

            {/* Button to open live nearby markets */}
            {onOpenNearbyMarkets && (
              <button
                onClick={onOpenNearbyMarkets}
                className="w-full py-4 rounded-2xl bg-[#16532b] hover:bg-green-800 text-white text-xs font-black shadow-md flex items-center justify-center gap-2.5 transition-all cursor-pointer"
              >
                <Compass className="w-4 h-4 text-emerald-300" />
                <span>View Real Nearby APMC Mandis & Processing Plants</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

