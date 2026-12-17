import React, { useState, useEffect, useRef } from 'react';
import { 
  FlaskConical, Layers, Calendar, Sprout, ShieldAlert, Sparkles, CheckCircle2
} from 'lucide-react';
import { FertilizerCalculator } from './FertilizerCalculator';
import { BoundaryCroppingGuide } from './BoundaryCroppingGuide';
import { useAppText } from '../locales/useAppText';

export const SoilGuidanceView: React.FC = () => {
  const { L } = useAppText();
  const [activeTab, setActiveTab] = useState<'FERTILIZER' | 'BOUNDARY' | 'CALENDAR'>('FERTILIZER');
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollParent = rootRef.current?.closest('.overflow-y-auto');
    if (scrollParent) scrollParent.scrollTo({ top: 0, behavior: 'auto' });
    window.scrollTo(0, 0);
  }, [activeTab]);

  return (
    <div ref={rootRef} className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shrink-0 shadow-sm">
            <Sprout className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{L('Agronomic Intelligence & Soil Hub')}</h2>
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                ICAR Certified
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Scientific soil health management, commercial N-P-K bag split calculations, and biological boundary companion cropping
            </p>
          </div>
        </div>
      </div>

      {/* Tab Navigation Bar */}
      <div className="flex items-center gap-2.5 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('FERTILIZER')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all border cursor-pointer ${
            activeTab === 'FERTILIZER'
              ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          <span>N-P-K Commercial Fertilizer Calculator</span>
        </button>

        <button
          onClick={() => setActiveTab('BOUNDARY')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all border cursor-pointer ${
            activeTab === 'BOUNDARY'
              ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Multiple Crops at Boundary (Companion Guide)</span>
        </button>

        <button
          onClick={() => setActiveTab('CALENDAR')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all border cursor-pointer ${
            activeTab === 'CALENDAR'
              ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Farming Guidance & Spray Calendar</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {activeTab === 'FERTILIZER' && <FertilizerCalculator />}
        {activeTab === 'BOUNDARY' && <BoundaryCroppingGuide />}
        {activeTab === 'CALENDAR' && (
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-black text-slate-900">Crop Health & Timely Spray Protocol</h3>
                <p className="text-xs text-slate-500 font-medium">Standard 4-stage foliar spray and fertigation calendar formulated for Western Maharashtra</p>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Kharif / Rabi Cycle
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">Stage 1 · Day 0–15</span>
                <h4 className="font-black text-sm text-slate-900">Germination & Establishment</h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Seed treatment with Trichoderma viride @ 5g/kg + Humic acid drenching for root nodulation.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">Stage 2 · Day 20–35</span>
                <h4 className="font-black text-sm text-slate-900">Vegetative Vigour</h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  First split of Urea + 19:19:19 water-soluble foliar spray @ 5g/L for foliage expansion.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">Stage 3 · Day 40–55</span>
                <h4 className="font-black text-sm text-slate-900">Flowering & Fruit Set</h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  0:52:34 (MKP) + Micronutrient boron @ 1g/L to prevent flower drop and ensure uniform pollination.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">Stage 4 · Day 60+</span>
                <h4 className="font-black text-sm text-slate-900">Fruit Development & Brix</h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  0:0:50 (Potassium sulphate) @ 5g/L for skin shine, uniform fruit weight, and shelf-life firmness.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

