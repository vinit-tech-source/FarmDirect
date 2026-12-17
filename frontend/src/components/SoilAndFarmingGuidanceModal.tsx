import React, { useState } from 'react';
import {
  X, FlaskConical, Layers, Calendar, Sprout,
  HelpCircle, CheckCircle2, ChevronRight, ShieldAlert, Sparkles,
  Maximize2, Minimize2
} from 'lucide-react';
import { FertilizerCalculator } from './FertilizerCalculator';
import { BoundaryCroppingGuide } from './BoundaryCroppingGuide';
import { useTranslation } from 'react-i18next';

interface SoilAndFarmingGuidanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'FERTILIZER' | 'BOUNDARY' | 'CALENDAR';
}

export const SoilAndFarmingGuidanceModal: React.FC<SoilAndFarmingGuidanceModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'FERTILIZER'
}) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'FERTILIZER' | 'BOUNDARY' | 'CALENDAR'>(initialTab);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(true);

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${isFullscreen ? 'w-screen h-screen' : 'p-3 sm:p-5 bg-black/75 backdrop-blur-sm'} animate-fade-in`}>
      <div className={`bg-slate-950 text-slate-100 flex flex-col border border-slate-800 shadow-2xl overflow-hidden transition-all duration-300 ${isFullscreen ? 'w-full h-full rounded-none' : 'w-full max-w-6xl max-h-[94vh] rounded-3xl'
        }`}>

        {/* Modal Top Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shrink-0 border-b border-slate-800 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-950/40">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="font-black text-xl text-white">Agronomic Intelligence & Soil Hub</h3>
                <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/60">
                  ICAR Certified
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium mt-0.5">
                Comprehensive soil health, N-P-K fertilizer split calculations, and biological boundary companion planting
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-700"
              title={isFullscreen ? 'Exit Full Screen' : 'Open Full Screen'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-400 hover:border-rose-800 transition-all border border-slate-700"
              title="Close Hub"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Selection Bar */}
        <div className="flex items-center gap-3 px-6 py-3 bg-slate-900/90 border-b border-slate-800 overflow-x-auto no-scrollbar shrink-0">
          <button
            onClick={() => setActiveTab('FERTILIZER')}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-black transition-all border ${activeTab === 'FERTILIZER'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-950'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
          >
            <FlaskConical className="w-4 h-4 text-emerald-300" />
            <span>N-P-K Commercial Fertilizer Calculator</span>
          </button>

          <button
            onClick={() => setActiveTab('BOUNDARY')}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-black transition-all border ${activeTab === 'BOUNDARY'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-950'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
          >
            <Layers className="w-4 h-4 text-emerald-300" />
            <span>Multiple Crops at Boundary (Companion Guide)</span>
          </button>

          <button
            onClick={() => setActiveTab('CALENDAR')}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-black transition-all border ${activeTab === 'CALENDAR'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-950'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
          >
            <Calendar className="w-4 h-4 text-emerald-300" />
            <span>Farming Guidance & Spray Calendar</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-950">
          {activeTab === 'FERTILIZER' && (
            <div className="animate-fade-in-up">
              <FertilizerCalculator />
            </div>
          )}

          {activeTab === 'BOUNDARY' && (
            <div className="animate-fade-in-up">
              <BoundaryCroppingGuide />
            </div>
          )}

          {activeTab === 'CALENDAR' && (
            <div className="space-y-6 animate-fade-in-up max-w-6xl mx-auto">
              <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-800/60 rounded-2xl p-6 text-white shadow-xl">
                <h4 className="text-xl font-black">Crop Protection & Spray Schedule (Maharashtra Agro-Climatic Zone)</h4>
                <p className="text-xs text-slate-300 mt-1">
                  Synchronized weekly agronomic operations from seed sowing to harvest packing.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2.5">
                  <span className="text-xs font-black font-mono uppercase text-emerald-300 bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-800/50 block w-fit">Stage 1 (0-15 Days)</span>
                  <h5 className="font-extrabold text-sm text-white">Nursery & Basal Nutrition</h5>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    Treat seeds with <em>Trichoderma viride</em> (4g/kg). Apply full dose of DAP and FYM before final bed preparation.
                  </p>
                </div>

                <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2.5">
                  <span className="text-xs font-black font-mono uppercase text-blue-300 bg-blue-950/80 px-2.5 py-1 rounded border border-blue-800/50 block w-fit">Stage 2 (16-35 Days)</span>
                  <h5 className="font-extrabold text-sm text-white">Vegetative & Intercultural</h5>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    First top-dressing with Urea (1/3rd dose). Spray Neem Oil (1500 ppm @ 3ml/L) to deter early sucking pests (thrips and aphids).
                  </p>
                </div>

                <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2.5">
                  <span className="text-xs font-black font-mono uppercase text-amber-300 bg-amber-950/80 px-2.5 py-1 rounded border border-amber-800/50 block w-fit">Stage 3 (36-60 Days)</span>
                  <h5 className="font-extrabold text-sm text-white">Flowering & Fruit Initiation</h5>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    Apply MOP for fruit firmness. Foliar spray of 19:19:19 water-soluble fertilizer + micronutrient mixture (Zinc, Boron).
                  </p>
                </div>

                <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2.5">
                  <span className="text-xs font-black font-mono uppercase text-rose-300 bg-rose-950/80 px-2.5 py-1 rounded border border-rose-800/50 block w-fit">Stage 4 (60+ Days)</span>
                  <h5 className="font-extrabold text-sm text-white">Harvest & FarmDirect Packing</h5>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    Pick fruit at color-break / turning stage for distant transit (Vashi APMC). Upload photo to FarmDirect AI Grading for instant quality scoring.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium shrink-0">
          <span>* Soil health & boundary companion guidelines formulated in compliance with ICAR & State Agricultural Universities.</span>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-md shadow-emerald-950"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
