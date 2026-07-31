import React from 'react';
import { MapPin, Truck, AlertCircle, Users } from 'lucide-react';

interface LiveTransportMapProps {
  farmerLocation: string;
  wholesalerLocation: string;
  distanceKm: number;
  farmerShareRs: number;
  wholesalerShareRs: number;
  activeDrivers?: number;
}

export const LiveTransportMap: React.FC<LiveTransportMapProps> = ({
  farmerLocation,
  wholesalerLocation,
  distanceKm,
  farmerShareRs,
  wholesalerShareRs,
  activeDrivers = 3,
}) => {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-inner mt-4">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <h4 className="font-extrabold text-sm flex items-center gap-2 text-slate-800">
          <Truck className="w-4 h-4 text-orange-600" />
          Live Route & Transportation Status
        </h4>
        <div className="flex items-center gap-1 text-[11px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded-full border border-green-200">
          <Users className="w-3 h-3" />
          {activeDrivers} Drivers in Area
        </div>
      </div>

      {/* Map Area Simulation */}
      <div className="relative h-48 bg-[#e2e8f0] flex items-center justify-center overflow-hidden">
        {/* Decorative Map Pattern Background */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        />

        {/* Route Line */}
        <div className="absolute top-1/2 left-[20%] right-[20%] h-1 bg-slate-300 -translate-y-1/2 rounded border-t-2 border-dashed border-orange-500 z-0"></div>

        {/* Farmer Location */}
        <div className="absolute top-1/2 left-[20%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
          <div className="bg-white p-1.5 rounded-full shadow-md border-2 border-green-500 z-10 relative">
            <MapPin className="w-4 h-4 text-green-600" />
          </div>
          <span className="mt-1.5 bg-white/90 backdrop-blur text-[10px] font-extrabold px-2 py-0.5 rounded shadow-sm border border-slate-200 whitespace-nowrap">
            {farmerLocation}
          </span>
        </div>

        {/* Active Driver Icons randomly scattered on the route */}
        {Array.from({ length: activeDrivers }).map((_, idx) => {
          const leftPos = 30 + (idx * (40 / activeDrivers)); // Spacing them between 30% and 70%
          return (
            <div 
              key={idx}
              className="absolute top-1/2 -translate-y-1/2 z-10 animate-pulse"
              style={{ left: `${leftPos}%` }}
            >
              <div className="bg-orange-100 p-1 rounded border border-orange-400 shadow-sm">
                <Truck className="w-3 h-3 text-orange-600" />
              </div>
            </div>
          );
        })}

        {/* Distance Badge in Center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[150%] z-10">
          <span className="bg-slate-800 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow border border-slate-700 whitespace-nowrap">
            Total Distance: {distanceKm} km
          </span>
        </div>

        {/* Wholesaler Location */}
        <div className="absolute top-1/2 right-[20%] translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
          <div className="bg-white p-1.5 rounded-full shadow-md border-2 border-blue-500 z-10 relative">
            <MapPin className="w-4 h-4 text-blue-600" />
          </div>
          <span className="mt-1.5 bg-white/90 backdrop-blur text-[10px] font-extrabold px-2 py-0.5 rounded shadow-sm border border-slate-200 whitespace-nowrap">
            {wholesalerLocation}
          </span>
        </div>
      </div>

      {/* 50/50 Split Information Bar */}
      <div className="bg-white border-t border-slate-200 p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h5 className="text-xs font-bold text-slate-900 uppercase">Equitable 50-50% Transportation Split</h5>
            <p className="text-[11px] text-slate-500 mt-0.5">
              To ensure fairness, transport costs are split equally. Drivers receive 100% upfront via Razorpay Escrow.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-slate-100">
              <div className="flex justify-between items-center bg-green-50 px-3 py-2 rounded-lg border border-green-100">
                <span className="text-[11px] font-bold text-green-900">Farmer Pays (50%)</span>
                <span className="text-sm font-extrabold text-green-700">₹{farmerShareRs}</span>
              </div>
              <div className="flex justify-between items-center bg-blue-50 px-3 py-2 rounded-lg border border-blue-100">
                <span className="text-[11px] font-bold text-blue-900">You Pay (50%)</span>
                <span className="text-sm font-extrabold text-blue-700">₹{wholesalerShareRs}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
