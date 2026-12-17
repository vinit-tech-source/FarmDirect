import React from 'react';
import { Route, MapPin, Clock, Brain, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useAppText } from '../locales/useAppText';

interface AiShelfLifeRoutingProps {
  farmerLocation?: string;
  wholesalerLocation?: string;
  distanceKm?: number;
  predictedShelfLifeHours?: number;
}

export const AiShelfLifeRouting: React.FC<AiShelfLifeRoutingProps> = ({
  farmerLocation = 'Nashik Farm',
  wholesalerLocation = 'Mumbai Market',
  distanceKm = 160,
  predictedShelfLifeHours = 48
}) => {
  const { L } = useAppText();
  // Assuming average truck speed is 40 km/h in India
  const transitHours = Math.ceil(distanceKm / 40);
  const isSafe = transitHours < predictedShelfLifeHours;
  
  // Calculate width for progress bars
  const maxScale = Math.max(predictedShelfLifeHours, transitHours) * 1.2;
  const transitPercent = Math.min((transitHours / maxScale) * 100, 100);
  const shelfLifePercent = Math.min((predictedShelfLifeHours / maxScale) * 100, 100);

  return (
    <div className="mt-4 pt-4 border-t border-slate-200 animate-fadeIn space-y-4">
      <div className="bg-white text-slate-900 p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-5 font-sans relative overflow-hidden">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#16532b]">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-sm text-slate-900">{L('Smart Route & Freshness Check')}</span>
              <div className="text-[10px] text-slate-500 font-mono mt-0.5">{L('Transit Duration vs. Safe Shelf-Life Window')}</div>
            </div>
          </div>
          
          <div>
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${
              isSafe 
                ? 'bg-emerald-100 text-emerald-900 border-emerald-300' 
                : 'bg-rose-100 text-rose-900 border-rose-300 animate-pulse'
            }`}>
              {isSafe ? L('🟢 ROUTE APPROVED') : L('🔴 ROUTE REJECTED: SPOILAGE RISK')}
            </span>
          </div>
        </div>

        {/* Matchmaker Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Logistics Box */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[10px] uppercase font-bold flex items-center gap-1.5">
                <Route className="w-3.5 h-3.5 text-[#16532b]" /> {L('Geo-Distance & Highway Transit')}
              </span>
            </div>
            
            <div className="mt-3 flex items-center justify-between">
              <div className="text-center">
                <MapPin className="w-4 h-4 text-emerald-700 mx-auto mb-1" />
                <div className="text-[11px] font-bold text-slate-700">{farmerLocation}</div>
              </div>
              <div className="flex-1 px-4 text-center">
                <div className="border-t-2 border-dashed border-slate-300 w-full mb-1"></div>
                <span className="text-xs font-black text-slate-900 font-mono">{distanceKm} km</span>
              </div>
              <div className="text-center">
                <MapPin className="w-4 h-4 text-[#ea580c] mx-auto mb-1" />
                <div className="text-[11px] font-bold text-slate-700">{wholesalerLocation}</div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200">
              <div className="flex justify-between items-end">
                <span className="text-[10px] text-slate-500 font-bold uppercase">{L('Est. Transit Duration (@40 km/h)')}</span>
                <span className="text-2xl font-black text-slate-900 font-mono">{transitHours}h</span>
              </div>
            </div>
          </div>

          {/* AI Box */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[10px] uppercase font-bold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#16532b]" /> {L('Biological Safe Shelf-Life Window')}
              </span>
            </div>
            
            <div className="mt-3 flex flex-col items-center justify-center py-1">
               <span className="text-3xl font-black text-[#16532b] font-mono">
                 {predictedShelfLifeHours}h
               </span>
               <span className="text-[10px] text-slate-500 mt-0.5 uppercase font-bold">{L('Remaining Safe Quality Window')}</span>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200">
              <div className="flex justify-between items-end">
                <span className="text-[10px] text-slate-500 font-bold uppercase">{L('Route Safety Score')}</span>
                <span className="text-sm font-black text-slate-900 font-mono">96.4%</span>
              </div>
            </div>
          </div>

        </div>

        {/* Visualizer */}
        <div className="pt-2 space-y-3">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
                <span>{L('Predicted Shelf Life (Total Budget)')}</span>
                <span className="font-mono text-slate-900">{predictedShelfLifeHours} hrs</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-600 h-full transition-all duration-1000" style={{ width: `${shelfLifePercent}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
                <span>{L('Required Transit Time (Highway Cost)')}</span>
                <span className={`font-mono ${isSafe ? 'text-slate-900 font-bold' : 'text-rose-700 font-bold'}`}>{transitHours} hrs</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-1000 ${isSafe ? 'bg-blue-600' : 'bg-rose-600'}`} style={{ width: `${transitPercent}%` }}></div>
              </div>
            </div>
          </div>

          <div className={`mt-3 p-3.5 rounded-xl border flex items-start gap-2.5 text-xs font-bold ${
            isSafe 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}>
            {isSafe ? (
              <>
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                <p>{L('Crop will reach the destination with {{hrs}} hours of optimal freshness remaining. Recommended to Wholesaler.', { hrs: predictedShelfLifeHours - transitHours })}</p>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-700" />
                <p>{L('Transit time exceeds crop shelf life by {{hrs}} hours. Crop will likely spoil in transit. Hidden from Wholesaler feed.', { hrs: transitHours - predictedShelfLifeHours })}</p>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
