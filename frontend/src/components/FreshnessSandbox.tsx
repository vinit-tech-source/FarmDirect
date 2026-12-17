import React, { useState } from 'react';
import { Clock, Thermometer, Sparkles, Brain, Cpu, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAppText } from '../locales/useAppText';

interface FreshnessSandboxProps {
  onNavigateBack?: () => void;
}

export const FreshnessSandbox: React.FC<FreshnessSandboxProps> = ({ onNavigateBack }) => {
  const { L } = useAppText();
  const [f0, setF0] = useState<number>(96);
  const [hoursElapsed, setHoursElapsed] = useState<number>(18);
  const [tempEnv, setTempEnv] = useState<number>(30);
  const [cropType, setCropType] = useState<'TOMATO' | 'SPINACH' | 'ONION'>('TOMATO');

  // biological constants
  const lambdaMap = {
    TOMATO: { lambda: 0.018, tOpt: 12, name: 'Desi Red Tomatoes (Category C Perishable)' },
    SPINACH: { lambda: 0.040, tOpt: 4, name: 'Fresh Palak / Leafy Greens (Category C High Sensitivity)' },
    ONION: { lambda: 0.003, tOpt: 15, name: 'Nashik Red Onions (Category B Medium Life)' }
  };

  const currentCrop = lambdaMap[cropType];
  
  // compute F(t) = F0 * e^(-(lambda * (T_env / T_opt) * Δt))
  const exponent = -(currentCrop.lambda * (tempEnv / currentCrop.tOpt) * hoursElapsed);
  const rawFt = f0 * Math.exp(exponent);
  const ft = Math.max(0, Math.min(100, Math.round(rawFt * 10) / 10));

  const getBadgeInfo = (score: number) => {
    if (score >= 90) return { label: 'Optimal Condition', color: 'text-emerald-900 bg-emerald-100 border-emerald-300', desc: 'Pristine quality. Eligible for top APMC wholesale pricing.' };
    if (score >= 70) return { label: 'Good Commercial Grade', color: 'text-amber-900 bg-amber-100 border-amber-300', desc: 'Ideal for inter-district wholesale transport.' };
    if (score >= 50) return { label: 'Moderate Spoilage Risk', color: 'text-orange-900 bg-orange-100 border-orange-300', desc: 'Requires dispatch within 12 hours. AI prompts 5-10% price discount.' };
    if (score >= 30) return { label: 'High Spoilage Risk', color: 'text-red-900 bg-red-100 border-red-300', desc: 'Restricted to local buyers (<50 km) or food processing factories (puree/sauce).' };
    return { label: 'Critical / Sub-Optimal', color: 'text-rose-950 bg-rose-200 border-rose-400', desc: 'Immediate liquidation or transfer to nearby cold storage required.' };
  };

  const badgeInfo = getBadgeInfo(ft);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* 1. Top Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {onNavigateBack && (
            <button
              onClick={onNavigateBack}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              title="Return to Dashboard"
            >
              <ArrowLeft className="w-5 h-5 text-[#16532b]" />
            </button>
          )}
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shrink-0 shadow-sm">
            <Brain className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {L('Produce Freshness & Transit Estimator')}
              </h2>
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                {L('Live Shelf-Life Tool')}
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mt-1">
              {L('Estimate arrival freshness based on harvest quality, transit hours, and route weather conditions.')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 shrink-0">
          <ShieldCheck className="w-4 h-4 text-[#16532b]" />
          <span>{L('Live Route Protection')}</span>
        </div>
      </div>

      {/* 2. Interactive Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Sliders Box (Left 7 Cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#16532b]" />
              {L('Configure Harvest & Transit Conditions')}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              {L('Adjust crop type, harvest grade, and route temperature to preview arrival quality.')}
            </p>
          </div>

          {/* 1. Crop Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-slate-700 uppercase tracking-wide">
              {L('1. Select Produce Category')}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setCropType('TOMATO')}
                className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                  cropType === 'TOMATO' 
                    ? 'border-[#16532b] bg-emerald-50 text-slate-900 shadow-xs' 
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="text-sm font-black">🍅 Desi Tomatoes</div>
                <div className="text-[11px] text-slate-500 font-medium mt-0.5">Perishable • Ideal 12°C</div>
              </button>

              <button
                type="button"
                onClick={() => setCropType('SPINACH')}
                className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                  cropType === 'SPINACH' 
                    ? 'border-[#16532b] bg-emerald-50 text-slate-900 shadow-xs' 
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="text-sm font-black">🥬 Palak / Greens</div>
                <div className="text-[11px] text-slate-500 font-medium mt-0.5">High Sensitivity • Ideal 4°C</div>
              </button>

              <button
                type="button"
                onClick={() => setCropType('ONION')}
                className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                  cropType === 'ONION' 
                    ? 'border-[#16532b] bg-emerald-50 text-slate-900 shadow-xs' 
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="text-sm font-black">🧅 Red Onions</div>
                <div className="text-[11px] text-slate-500 font-medium mt-0.5">Medium Life • Ideal 15°C</div>
              </button>
            </div>
          </div>

          {/* 2. F0 Initial Quality Slider */}
          <div className="space-y-2 pt-1">
            <div className="flex justify-between items-center text-xs font-black text-slate-700">
              <span>{L('2. Initial Harvest Quality Grade')}</span>
              <span className="text-[#16532b] font-mono text-sm font-black bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                {f0}%
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={f0}
              onChange={(e) => setF0(Number(e.target.value))}
              className="w-full accent-[#16532b] h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-medium">
              <span>50% (Bruised / Sub-optimal)</span>
              <span>100% (Pristine Grade A Harvest)</span>
            </div>
          </div>

          {/* 3. Elapsed Hours Slider */}
          <div className="space-y-2 pt-1">
            <div className="flex justify-between items-center text-xs font-black text-slate-700">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                {L('3. Hours Since Harvest')}
              </span>
              <span className="text-slate-900 font-mono text-sm font-black bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
                {hoursElapsed} Hours
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="72"
              value={hoursElapsed}
              onChange={(e) => setHoursElapsed(Number(e.target.value))}
              className="w-full accent-[#16532b] h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-medium">
              <span>0h (Freshly Harvested)</span>
              <span>24h (1 Day)</span>
              <span>48h (2 Days)</span>
              <span>72h (3 Days)</span>
            </div>
          </div>

          {/* 4. Transit Temperature Slider */}
          <div className="space-y-2 pt-1">
            <div className="flex justify-between items-center text-xs font-black text-slate-700">
              <span className="flex items-center gap-1.5">
                <Thermometer className="w-3.5 h-3.5 text-amber-600" />
                {L('4. Ambient Transit Temperature')}
              </span>
              <span className="text-amber-800 font-mono text-sm font-black bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                {tempEnv}°C
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="45"
              step="1"
              value={tempEnv}
              onChange={(e) => setTempEnv(Number(e.target.value))}
              className="w-full accent-amber-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-medium">
              <span>10°C (Reefer Cold Chain)</span>
              <span>25°C (Mild Morning)</span>
              <span>35°C (Summer Afternoon)</span>
              <span>45°C (Severe Heatwave)</span>
            </div>
          </div>

        </div>

        {/* Live Output Card (Right 5 Cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <span className="text-[11px] uppercase font-black text-slate-500 tracking-wider">
              {L('Estimated Arrival Quality')}
            </span>
            <div className="flex items-baseline gap-2 mt-1.5">
              <span className="text-4xl font-black text-slate-900 font-mono">
                {ft}%
              </span>
              <span className="text-xs font-bold text-slate-500">
                {L('Arrival Freshness Score')}
              </span>
            </div>
          </div>

          <div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${badgeInfo.color}`}>
              <CheckCircle2 className="w-3.5 h-3.5" />
              {badgeInfo.label}
            </span>
            <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
              {badgeInfo.desc}
            </p>
          </div>

          {/* Transit Condition Summary */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">
              {L('Transit Quality Summary')}
            </span>
            <div className="text-xs text-slate-700 space-y-1.5 font-medium">
              <div className="flex justify-between">
                <span>Crop Sensitivity:</span>
                <strong className="text-slate-900">{cropType === 'SPINACH' ? 'High (Leafy Green)' : cropType === 'TOMATO' ? 'Moderate (Fresh Produce)' : 'Low (Dry Storage)'}</strong>
              </div>
              <div className="flex justify-between">
                <span>Optimal Storage Temp:</span>
                <strong className="text-slate-900">{currentCrop.tOpt}°C</strong>
              </div>
              <div className="flex justify-between">
                <span>Thermal Stress Level:</span>
                <strong className="text-[#16532b]">{tempEnv <= currentCrop.tOpt + 6 ? 'Optimal' : tempEnv <= 32 ? 'Moderate' : 'High Heat Risk'}</strong>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 font-medium leading-relaxed">
            🌾 <strong>Agronomic Insight:</strong> Produce decay is modeled continuously. If produce drops below F(t) &lt; 70%, the system automatically unlocks the Spoilage Mitigation routing to nearby APMC yards and processing plants.
          </div>
        </div>

      </div>

    </div>
  );
};
