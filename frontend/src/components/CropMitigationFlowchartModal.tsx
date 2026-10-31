import React, { useState, useEffect } from 'react';
import { 
  X, GitFork, ArrowDown, ArrowRight, AlertTriangle, CheckCircle2, 
  MapPin, Factory, Truck, Sparkles, Clock, RefreshCw, Compass, ShieldAlert,
  Maximize2, Minimize2, Check, ShieldCheck, Activity, AlertOctagon
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { api } from '../api';

interface CropMitigationFlowchartModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenNearbyMarkets?: () => void;
  targetCrop?: {
    cropName: string;
    f0Score: number;
    category: string;
    hoursSinceHarvest: number;
  };
}

export const CropMitigationFlowchartModal: React.FC<CropMitigationFlowchartModalProps> = ({
  isOpen,
  onClose,
  onOpenNearbyMarkets,
  targetCrop
}) => {
  const { t } = useTranslation();

  // Test simulation scenarios to animate path through the flowchart
  const [activeScenario, setActiveScenario] = useState<'GRADE_A_SOLD' | 'LOW_GRADE' | 'UNSOLD_TIMEOUT'>('UNSOLD_TIMEOUT');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(true);
  const [apiResult, setApiResult] = useState<{
    requires_fallback: boolean;
    reason: string;
    recommended_action: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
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
        // Fallback gracefully
      });
    }
  }, [isOpen, activeScenario, targetCrop]);

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${isFullscreen ? 'w-screen h-screen' : 'p-3 sm:p-5 bg-black/80 backdrop-blur-md'} animate-fade-in`}>
      <div className={`bg-slate-950 text-slate-100 flex flex-col border border-slate-800 shadow-2xl overflow-hidden transition-all duration-300 ${
        isFullscreen ? 'w-full h-full rounded-none' : 'w-full max-w-7xl max-h-[94vh] rounded-3xl'
      }`}>
        
        {/* Top Header */}
        <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-950/40">
              <GitFork className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-black text-white tracking-tight">Sub-Optimal & Unsold Crop Mitigation Engine</h2>
                <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-700/60">
                  Decision Tree Flowchart
                </span>
                <span className="text-xs font-mono text-slate-400 hidden lg:inline">
                  Decay Formula: F(t) = F₀ · e^(-λt) • Zero Distress Dumping
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">
                Algorithmic fallback routing when produce quality drops below threshold or remains unsold past freshness window
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-700 cursor-pointer"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-400 hover:border-rose-800 transition-all border border-slate-700 cursor-pointer"
              title="Close Mitigation Engine"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scenario Simulator Controls */}
        <div className="bg-slate-900/90 border-b border-slate-800 px-6 py-3 flex items-center justify-between flex-wrap gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-black text-slate-300 uppercase tracking-wide">
              Test Examiner Simulation Scenario:
            </span>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={() => setActiveScenario('GRADE_A_SOLD')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all border cursor-pointer ${
                activeScenario === 'GRADE_A_SOLD'
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-950/60'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              Case 1: Grade A (F₀ ≥ 80%) & Sold
            </button>

            <button
              onClick={() => setActiveScenario('LOW_GRADE')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all border cursor-pointer ${
                activeScenario === 'LOW_GRADE'
                  ? 'bg-amber-600 text-white border-amber-500 shadow-md shadow-amber-950/60'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              Case 2: Sub-Optimal Quality (F₀ &lt; 80%)
            </button>

            <button
              onClick={() => setActiveScenario('UNSOLD_TIMEOUT')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all border cursor-pointer ${
                activeScenario === 'UNSOLD_TIMEOUT'
                  ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-950/60'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              Case 3: Unsold Produce Timeout (Δt &gt; 36h)
            </button>
          </div>
        </div>

        {/* Live Engine Verdict Banner */}
        {apiResult && (
          <div className={`px-6 py-3 border-b flex items-center justify-between text-xs font-bold ${
            apiResult.requires_fallback 
              ? 'bg-amber-950/40 text-amber-200 border-amber-800/60' 
              : 'bg-emerald-950/40 text-emerald-200 border-emerald-800/60'
          }`}>
            <div className="flex items-center gap-2.5">
              <ShieldAlert className={`w-4 h-4 shrink-0 ${apiResult.requires_fallback ? 'text-amber-400' : 'text-emerald-400'}`} />
              <span>
                <strong className={apiResult.requires_fallback ? 'text-amber-300' : 'text-emerald-300'}>
                  Live FastAPI Mitigation Engine:
                </strong> {apiResult.reason}
              </span>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-mono font-black uppercase shrink-0 border ${
              apiResult.requires_fallback 
                ? 'bg-amber-900/60 text-amber-200 border-amber-700' 
                : 'bg-emerald-900/60 text-emerald-200 border-emerald-700'
            }`}>
              {apiResult.recommended_action}
            </span>
          </div>
        )}

        {/* Modal Body: Interactive Flowchart Canvas */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8 space-y-6">
          
          <div className="max-w-5xl mx-auto space-y-6">
            
            {/* Level 1: Harvest & AI Grading Input */}
            <div className="flex flex-col items-center">
              <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl border-2 border-slate-700 shadow-xl text-center max-w-lg w-full">
                <span className="text-xs font-mono font-black text-emerald-400 uppercase tracking-widest block">Input Stage</span>
                <h4 className="font-black text-base text-white mt-1">Farmer Harvests & Uploads Crop Photo</h4>
                <p className="text-xs text-slate-400 font-medium mt-0.5">YOLOv8 Edge Computer Vision Runs Multi-Factor Surface & Color Analysis</p>
              </div>
              <ArrowDown className="w-6 h-6 text-emerald-500 my-2 animate-bounce" />
            </div>

            {/* Level 2: Quality Decision Diamond */}
            <div className="flex flex-col items-center">
              <div className={`px-8 py-5 rounded-2xl border-2 text-center max-w-xl w-full transition-all shadow-xl ${
                activeScenario === 'LOW_GRADE'
                  ? 'bg-amber-950/60 border-amber-500 ring-2 ring-amber-500/30'
                  : 'bg-slate-900 border-slate-700'
              }`}>
                <span className="text-xs font-mono font-black uppercase tracking-wider text-slate-400 block">Algorithmic Decision Gate 1</span>
                <h4 className="font-black text-base text-white mt-1">
                  Is Initial Quality Score F₀ ≥ 80% (Grade A)?
                </h4>
                <p className="text-xs text-slate-400 mt-1 font-medium">
                  Evaluated via YOLOv8 defect bounding boxes, skin micro-ruptures, and spectral color ripeness.
                </p>
              </div>
            </div>

            {/* Level 3: Dual Branch (Passed vs Sub-optimal) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start pt-2">
              
              {/* Branch Left: Passed F₀ >= 80% */}
              <div className="space-y-4 flex flex-col items-center">
                <div className="flex items-center gap-2 text-xs font-black text-emerald-300 bg-emerald-950 px-4 py-1.5 rounded-full border border-emerald-700 shadow">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  YES (F₀ ≥ 80% Premium Grade)
                </div>

                <div className={`w-full p-5 rounded-2xl border-2 text-center transition-all ${
                  activeScenario === 'GRADE_A_SOLD' || activeScenario === 'UNSOLD_TIMEOUT'
                    ? 'bg-emerald-950/30 border-emerald-500 shadow-lg'
                    : 'bg-slate-900/40 border-slate-800 opacity-40'
                }`}>
                  <span className="text-xs font-mono font-black uppercase text-emerald-400 tracking-wider block">Standard Marketplace</span>
                  <h5 className="font-black text-sm text-white mt-1">Listed for Direct Wholesale</h5>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Exposed to verified city institutional wholesalers (Mumbai, Pune) with 50/50 logistics escrow.
                  </p>
                </div>

                <ArrowDown className="w-5 h-5 text-slate-600 my-0.5" />

                {/* Sub-Decision: Sold in Freshness Window? */}
                <div className={`w-full p-5 rounded-2xl border-2 text-center transition-all ${
                  activeScenario === 'UNSOLD_TIMEOUT'
                    ? 'bg-rose-950/40 border-rose-500 shadow-xl'
                    : activeScenario === 'GRADE_A_SOLD'
                    ? 'bg-emerald-950/40 border-emerald-500 shadow-lg'
                    : 'bg-slate-900/40 border-slate-800 opacity-40'
                }`}>
                  <span className="text-xs font-mono font-black uppercase text-slate-400 tracking-wider block">Algorithmic Decision Gate 2</span>
                  <h5 className="font-black text-sm text-white mt-1">
                    Sold within Freshness Window (Δt &lt; 36 Hours)?
                  </h5>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    Biological Decay Formula: F(t) = F₀ · e^(-λt)
                  </p>
                </div>

                {/* Outcome A: Sold Successfully */}
                <div className={`w-full p-5 rounded-2xl border-2 text-center transition-all ${
                  activeScenario === 'GRADE_A_SOLD'
                    ? 'bg-gradient-to-r from-emerald-900 to-teal-900 text-white border-emerald-400 shadow-2xl scale-102 ring-2 ring-emerald-400/40'
                    : 'bg-slate-900/40 border-slate-800 text-slate-500 opacity-30'
                }`}>
                  <div className="flex items-center justify-center gap-2 text-sm font-black">
                    <Truck className="w-5 h-5 text-emerald-400" />
                    Deal Confirmed & Escrow Locked
                  </div>
                  <p className="text-xs mt-1 text-emerald-200 font-medium">
                    100% Upfront Driver Advance + 50/50 Split Applied automatically
                  </p>
                </div>
              </div>

              {/* Branch Right: Sub-Optimal (<80%) OR Unsold Timeout (Fallback Engine) */}
              <div className="space-y-4 flex flex-col items-center">
                <div className="flex items-center gap-2 text-xs font-black text-rose-300 bg-rose-950 px-4 py-1.5 rounded-full border border-rose-700 shadow">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  NO (F₀ &lt; 80%) OR Timeout (&gt;36h Unsold)
                </div>

                <div className={`w-full p-6 rounded-2xl border-2 text-center transition-all ${
                  activeScenario === 'LOW_GRADE' || activeScenario === 'UNSOLD_TIMEOUT'
                    ? 'bg-amber-950/70 text-amber-100 border-amber-500 shadow-2xl ring-2 ring-amber-500/30'
                    : 'bg-slate-900/40 border-slate-800 opacity-40'
                }`}>
                  <span className="text-xs font-mono font-black uppercase tracking-wider px-3 py-1 rounded-full bg-amber-900/80 text-amber-200 border border-amber-700 inline-block mb-1.5">
                    🚨 Emergency Fallback Triggered
                  </span>
                  <h5 className="font-black text-base text-white">Nearby Alternate Market Recommender</h5>
                  <p className="text-xs text-amber-200 mt-1 font-medium leading-relaxed">
                    Crops with thermal or spoilage risk are hidden from distant wholesale and automatically rerouted locally!
                  </p>
                </div>

                <ArrowDown className="w-5 h-5 text-amber-500 my-0.5" />

                {/* Level 4: 3 Local Re-Routing Channels */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                  
                  {/* Channel 1: Nearby APMC */}
                  <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-center hover:border-emerald-600 transition-all">
                    <MapPin className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
                    <span className="text-xs font-black text-white block">Nearby APMC</span>
                    <span className="text-[11px] text-slate-400 font-mono block mt-0.5">&lt;18 km Transit</span>
                  </div>

                  {/* Channel 2: Food Processing */}
                  <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-center hover:border-teal-600 transition-all">
                    <Factory className="w-5 h-5 text-teal-400 mx-auto mb-1.5" />
                    <span className="text-xs font-black text-white block">Processing Plant</span>
                    <span className="text-[11px] text-slate-400 font-mono block mt-0.5">Puree / Dehydration</span>
                  </div>

                  {/* Channel 3: Farm-Gate Clearance */}
                  <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-center hover:border-amber-600 transition-all">
                    <Truck className="w-5 h-5 text-amber-400 mx-auto mb-1.5" />
                    <span className="text-xs font-black text-white block">Village Tempo</span>
                    <span className="text-[11px] text-slate-400 font-mono block mt-0.5">Quick Local Sell</span>
                  </div>
                </div>

                {/* Button to open live nearby markets */}
                {onOpenNearbyMarkets && (
                  <button
                    onClick={onOpenNearbyMarkets}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black shadow-xl shadow-emerald-950/80 flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                  >
                    <Compass className="w-4 h-4 text-emerald-200" />
                    <span>View Real Nearby APMC Mandis & Processing Plants</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium shrink-0">
          <span>* Enforces Mathematical Maximum Distance D_max = 150 km for Category C Perishables to eliminate in-transit spoilage.</span>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all border border-slate-700 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
