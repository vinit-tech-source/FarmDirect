import React from 'react';
import { Route, MapPin, Clock, Brain, AlertTriangle, CheckCircle2 } from 'lucide-react';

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
  // Assuming average truck speed is 40 km/h in India
  const transitHours = Math.ceil(distanceKm / 40);
  const isSafe = transitHours < predictedShelfLifeHours;
  
  // Calculate width for progress bars
  const maxScale = Math.max(predictedShelfLifeHours, transitHours) * 1.2;
  const transitPercent = Math.min((transitHours / maxScale) * 100, 100);
  const shelfLifePercent = Math.min((predictedShelfLifeHours / maxScale) * 100, 100);

  return (
    <div className="mt-4 pt-4 border-t border-gray-200 animate-fadeIn space-y-4">
      <div className="bg-slate-900 text-white p-5 rounded-2xl space-y-5 font-sans relative overflow-hidden">
        
        {/* Background Decorative */}
        <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
          <Brain className="w-80 h-80" />
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Brain className="w-6 h-6 text-purple-400 animate-pulse" />
            </div>
            <div>
              <span className="font-extrabold text-sm text-white">AI Routing Engine</span>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5">YOLOv8 CV + Distance Matchmaker</div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <span className={`px-2.5 py-1 rounded text-[10px] font-extrabold uppercase tracking-wider border ${
              isSafe ? 'bg-green-500/20 text-green-300 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30 animate-pulse'
            }`}>
              {isSafe ? '🟢 ROUTE APPROVED' : '🔴 ROUTE REJECTED: SPOILAGE RISK'}
            </span>
          </div>
        </div>

        {/* Matchmaker Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          
          {/* Logistics Box */}
          <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1.5">
                <Route className="w-3.5 h-3.5" /> Geo-Distance & Transit
              </span>
            </div>
            
            <div className="mt-3 flex items-center justify-between">
              <div className="text-center">
                <MapPin className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                <div className="text-[10px] text-slate-400">{farmerLocation}</div>
              </div>
              <div className="flex-1 px-4 text-center">
                <div className="border-t-2 border-dashed border-slate-600 w-full mb-1"></div>
                <span className="text-xs font-bold text-white">{distanceKm} km</span>
              </div>
              <div className="text-center">
                <MapPin className="w-4 h-4 text-orange-400 mx-auto mb-1" />
                <div className="text-[10px] text-slate-400">{wholesalerLocation}</div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-700">
              <div className="flex justify-between items-end">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Est. Transit Time (40km/h)</span>
                <span className="text-2xl font-extrabold text-blue-400">{transitHours}h</span>
              </div>
            </div>
          </div>

          {/* AI Box */}
          <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> AI Predicted Shelf Life
              </span>
            </div>
            
            <div className="mt-3 flex flex-col items-center justify-center py-2">
               <span className="text-3xl font-extrabold text-purple-400">
                 {predictedShelfLifeHours}h
               </span>
               <span className="text-[10px] text-slate-400 mt-1 uppercase font-bold">Remaining Quality Window</span>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-700">
              <div className="flex justify-between items-end">
                <span className="text-[10px] text-slate-400 font-bold uppercase">Confidence Score</span>
                <span className="text-sm font-extrabold text-white">96.4%</span>
              </div>
            </div>
          </div>

        </div>

        {/* Visualizer */}
        <div className="pt-4 border-t border-slate-800 relative z-10 space-y-3">
          <h4 className="text-xs font-bold text-slate-300 uppercase">Matchmaking Analysis</h4>
          
          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
                <span>Predicted Shelf Life (Total Budget)</span>
                <span>{predictedShelfLifeHours} hrs</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full transition-all duration-1000" style={{ width: `${shelfLifePercent}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1">
                <span>Required Transit Time (Cost)</span>
                <span className={isSafe ? 'text-blue-400' : 'text-red-400'}>{transitHours} hrs</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-1000 ${isSafe ? 'bg-blue-500' : 'bg-red-500'}`} style={{ width: `${transitPercent}%` }}></div>
              </div>
            </div>
          </div>

          <div className={`mt-4 p-3 rounded-lg border flex items-start gap-2.5 text-xs font-bold ${
            isSafe ? 'bg-green-900/30 border-green-500/30 text-green-300' : 'bg-red-900/30 border-red-500/30 text-red-300'
          }`}>
            {isSafe ? (
              <>
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <p>Crop will reach the destination with {predictedShelfLifeHours - transitHours} hours of optimal freshness remaining. Recommended to Wholesaler.</p>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>Transit time exceeds crop shelf life by {transitHours - predictedShelfLifeHours} hours. Crop will likely spoil in transit. Hidden from Wholesaler feed.</p>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
