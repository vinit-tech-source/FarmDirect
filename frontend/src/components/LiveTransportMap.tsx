import React, { useState } from 'react';
import { 
  MapPin, Truck, AlertCircle, Users, Navigation, Radio, Gauge, 
  Thermometer, ShieldCheck, PhoneCall, FileText, CheckCircle2, 
  Clock, ArrowRight, Zap, RefreshCw, X, Download, ExternalLink
} from 'lucide-react';
import { useAppText } from '../locales/useAppText';

interface LiveTransportMapProps {
  farmerLocation: string;
  wholesalerLocation: string;
  distanceKm: number;
  farmerShareRs: number;
  wholesalerShareRs: number;
  activeDrivers?: number;
  tripId?: string;
  driverName?: string;
  vehicleNumber?: string;
  vehicleModel?: string;
  cargoDescription?: string;
  currentSpeed?: number;
  cargoTemp?: number;
}

export const LiveTransportMap: React.FC<LiveTransportMapProps> = ({
  farmerLocation,
  wholesalerLocation,
  distanceKm,
  farmerShareRs,
  wholesalerShareRs,
  activeDrivers = 4,
  tripId = 'TR-8492',
  driverName = 'Santosh Gite',
  vehicleNumber = 'MH-15-HG-9090',
  vehicleModel = 'Mahindra Bolero Pickup (1.5 Ton)',
  cargoDescription = '500 kg Desi Red Tomatoes (Category C Perishable)',
  currentSpeed = 44,
  cargoTemp = 14.8
}) => {
  const { L } = useAppText();
  const [mapLayer, setMapLayer] = useState<'TELEMATICS' | 'WAYPOINTS' | 'WAYBILL'>('TELEMATICS');
  const [isPingingGps, setIsPingingGps] = useState(false);
  const [lastPingTime, setLastPingTime] = useState('Just now (12s ago)');
  const [showWaybillModal, setShowWaybillModal] = useState(false);

  const totalFreight = farmerShareRs + wholesalerShareRs;
  const progressPercent = 80;
  const currentKm = Math.round((distanceKm * progressPercent) / 100);

  const handlePingGps = () => {
    setIsPingingGps(true);
    setTimeout(() => {
      setIsPingingGps(false);
      setLastPingTime('Just now (0s ago)');
    }, 700);
  };

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    farmerLocation || 'Pimpalgaon Baswant, Nashik'
  )}&destination=${encodeURIComponent(
    wholesalerLocation || 'Vashi APMC Market, Navi Mumbai'
  )}`;

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-sm mt-5 text-slate-900">
      
      {/* 1. Top Telematics Command Bar */}
      <div className="bg-white border-b border-slate-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#16532b] shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-black text-sm text-slate-900">
                {L('Live AIS-140 GPS Route Telematics')}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                {L('Active Satellite Lock')}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5 font-mono">
              Trip #{tripId} • {vehicleModel} • Reg: {vehicleNumber}
            </p>
          </div>
        </div>

        {/* View Switcher Tabs + Google Maps Action */}
        <div className="flex items-center gap-2 flex-wrap">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#16532b] hover:bg-green-800 text-white font-bold text-xs transition-colors shadow-xs cursor-pointer"
            title="Open exact live GPS route in Google Maps navigation"
          >
            <Navigation className="w-3.5 h-3.5 text-emerald-300" />
            <span>{L('Open in Google Maps')}</span>
            <ExternalLink className="w-3 h-3 opacity-80" />
          </a>

          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
            <button
              onClick={() => setMapLayer('TELEMATICS')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                mapLayer === 'TELEMATICS'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {L('Route Overview')}
            </button>
            <button
              onClick={() => setMapLayer('WAYPOINTS')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                mapLayer === 'WAYPOINTS'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {L('Tolls & Milestones')}
            </button>
            <button
              onClick={() => setShowWaybillModal(true)}
              className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 transition-all flex items-center gap-1 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#16532b]" />
              <span>{L('e-Way Bill')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Interactive Route Graphic Canvas */}
      <div className="p-6 bg-slate-50/70 space-y-6">
        
        {/* Route Details Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-700 font-bold">
            <Navigation className="w-4 h-4 text-[#16532b]" />
            <span>Corridor: <strong>NH-160 / Mumbai-Agra Expressway & Thane Bypass</strong></span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500 font-medium">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Ping: {lastPingTime}
            </span>
            <button 
              onClick={handlePingGps}
              disabled={isPingingGps}
              className="hover:text-slate-900 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${isPingingGps ? 'animate-spin text-[#16532b]' : ''}`} />
              <span>{L('Refresh Ping')}</span>
            </button>
          </div>
        </div>

        {/* Visual Road Milestone Track */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs relative">
          <div className="relative flex items-center justify-between z-10">
            {/* Origin */}
            <div className="flex flex-col items-start space-y-1">
              <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-[#16532b]">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="text-xs font-black text-slate-900">{farmerLocation}</span>
              <span className="text-[10px] text-slate-400 font-mono">Departed 08:00 AM (KM 0)</span>
            </div>

            {/* Toll Milestone */}
            <div className="hidden sm:flex flex-col items-center space-y-1">
              <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <span className="text-[11px] font-bold text-slate-600">Kasara Toll</span>
              <span className="text-[10px] text-slate-400 font-mono">11:15 AM (Paid)</span>
            </div>

            {/* Current Active Vehicle Location */}
            <div className="flex flex-col items-center space-y-1">
              <div className="w-10 h-10 rounded-2xl bg-[#ea580c] text-white flex items-center justify-center shadow-md animate-bounce">
                <Truck className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-[#ea580c]">
                KM {currentKm} / {distanceKm} km
              </span>
              <span className="text-[10px] text-slate-500 font-medium">Thane Bypass • 44 km/h</span>
            </div>

            {/* Destination */}
            <div className="flex flex-col items-end space-y-1">
              <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-300 flex items-center justify-center text-blue-700">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="text-xs font-black text-slate-900">{wholesalerLocation}</span>
              <span className="text-[10px] text-slate-400 font-mono">ETA: Today, 4:30 PM</span>
            </div>
          </div>

          {/* Road Progress Connecting Line */}
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-4">
            <div 
              className="bg-gradient-to-r from-emerald-600 to-[#ea580c] h-full rounded-full transition-all duration-1000"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 3. Real Live Telematics Gauge Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 text-[10px] font-bold uppercase">
              <span>{L('CRUISING SPEED')}</span>
              <Gauge className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="text-xl font-black text-slate-900 mt-1 font-mono">{currentSpeed} km/h</div>
            <span className="text-[10px] text-emerald-700 font-semibold">{L('Governor Safe (Max 60)')}</span>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 text-[10px] font-bold uppercase">
              <span>{L('CARGO BAY TEMP')}</span>
              <Thermometer className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="text-xl font-black text-slate-900 mt-1 font-mono">{cargoTemp}°C</div>
            <span className="text-[10px] text-emerald-700 font-semibold">{L('Optimal Aeration')}</span>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 text-[10px] font-bold uppercase">
              <span>{L('FASTAG TOLL PASS')}</span>
              <Radio className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="text-xl font-black text-slate-900 mt-1 font-mono">{L('Paid (₹165)')}</div>
            <span className="text-[10px] text-slate-500 font-semibold">{L('Kasara Cleared')}</span>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 text-[10px] font-bold uppercase">
              <span>{L('DRIVER ADVANCE')}</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-xl font-black text-emerald-700 mt-1 font-mono">{L('100% Paid')}</div>
            <span className="text-[10px] text-slate-500 font-semibold">₹{totalFreight} Escrow</span>
          </div>
        </div>

        {/* 4. Digital Escrow Split Breakdown Bar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#ea580c] text-white font-black flex items-center justify-center text-sm shadow-xs shrink-0">
              S
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-sm text-slate-900">{driverName}</span>
                <span className="text-[10px] font-black bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded">4.9★ (142 Trips)</span>
              </div>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                {vehicleNumber} • Integrated via Porter & Rural Network
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">{L('TOTAL FREIGHT')}</span>
              <span className="text-base font-black text-slate-900 font-mono">₹{totalFreight.toLocaleString('en-IN')}</span>
            </div>
            <div className="h-8 w-px bg-slate-200 mx-2" />
            <div className="text-right">
              <span className="text-[10px] font-bold text-emerald-700 uppercase block">{L('FARMER SHARE (50%)')}</span>
              <span className="text-base font-black text-emerald-700 font-mono">₹{farmerShareRs.toLocaleString('en-IN')}</span>
            </div>
            <div className="h-8 w-px bg-slate-200 mx-2" />
            <div className="text-right">
              <span className="text-[10px] font-bold text-blue-700 uppercase block">{L('BUYER SHARE (50%)')}</span>
              <span className="text-base font-black text-blue-700 font-mono">₹{wholesalerShareRs.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Waybill Modal */}
      {showWaybillModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 border border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#16532b]" />
                <h4 className="font-black text-base text-slate-900">{L('Official GST e-Way Bill')}</h4>
              </div>
              <button 
                onClick={() => setShowWaybillModal(false)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs font-mono bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-500">e-Way Bill No:</span>
                <span className="font-bold text-slate-900">EWB-8921-MAH-2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Valid Until:</span>
                <span className="font-bold text-emerald-700">30-Oct-2026, 23:59 IST</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Carrier:</span>
                <span className="font-bold text-slate-900">{driverName} ({vehicleNumber})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Consignor (Farmer):</span>
                <span className="font-bold text-slate-900">Ramesh Patel (Nashik)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Consignee (Wholesaler):</span>
                <span className="font-bold text-slate-900">Amit Agarwal (Mumbai)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Commodity:</span>
                <span className="font-bold text-slate-900">{cargoDescription}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#16532b]" />
                <span>{L('Open Route')}</span>
              </a>
              <button
                onClick={() => {
                  alert('e-Way Bill slip #EWB-8921-MAH-2026 downloaded to device.');
                  setShowWaybillModal(false);
                }}
                className="px-4 py-2 rounded-xl bg-[#16532b] hover:bg-green-800 text-white text-xs font-black flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{L('Download PDF Slip')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
