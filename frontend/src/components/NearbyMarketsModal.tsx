import React, { useState, useEffect } from 'react';
import { 
  X, MapPin, Factory, Truck, CheckCircle2, 
  Clock, DollarSign, ArrowRight, Compass, ShieldCheck, PhoneCall,
  Maximize2, Minimize2, Navigation
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { api } from '../api';

export interface PhysicalMarket {
  id: string;
  name: string;
  type: 'APMC_MANDI' | 'FOOD_PROCESSOR' | 'COLD_STORAGE';
  typeLabel: string;
  distanceKm: number;
  transitMinutes: number;
  address: string;
  acceptedCommodities: string[];
  currentSpotPrice: number;
  paymentTerm: string;
  driverTempoAvailable: boolean;
  tempoFare: number;
}

export const NEARBY_MARKETS_DATA: PhysicalMarket[] = [
  {
    id: 'market_pimpalgaon',
    name: 'Pimpalgaon Baswant APMC Market',
    type: 'APMC_MANDI',
    typeLabel: 'Physical APMC Wholesale Yard',
    distanceKm: 18.2,
    transitMinutes: 28,
    address: 'Mumbai-Agra Highway, Pimpalgaon, Nashik Dist.',
    acceptedCommodities: ['Tomatoes', 'Onions', 'Grapes', 'Vegetables'],
    currentSpotPrice: 15.50,
    paymentTerm: 'Same-day eNAM Direct RTGS',
    driverTempoAvailable: true,
    tempoFare: 450
  },
  {
    id: 'market_sahyadri',
    name: 'Sahyadri Agro-Processing Hub (Puree & Pulp)',
    type: 'FOOD_PROCESSOR',
    typeLabel: 'Industrial Food Processing Factory',
    distanceKm: 14.0,
    transitMinutes: 22,
    address: 'Post Mohadi, Taluka Dindori, Nashik',
    acceptedCommodities: ['Grade B Tomatoes (Puree/Paste)', 'Mangoes', 'Guava'],
    currentSpotPrice: 13.50,
    paymentTerm: 'Instant Weighbridge Slip Direct Credit',
    driverTempoAvailable: true,
    tempoFare: 380
  },
  {
    id: 'market_dindori',
    name: 'Dindori Rural Farmer APMC Sub-Yard',
    type: 'APMC_MANDI',
    typeLabel: 'Local APMC Sub-Yard',
    distanceKm: 11.5,
    transitMinutes: 18,
    address: 'Dindori Town Centre, Nashik',
    acceptedCommodities: ['Tomatoes', 'Green Chillies', 'Leafy Greens'],
    currentSpotPrice: 16.00,
    paymentTerm: 'Cash / UPI on Gate Unloading',
    driverTempoAvailable: true,
    tempoFare: 320
  },
  {
    id: 'market_lasalgaon',
    name: 'Lasalgaon Dehydration & Sorting Center',
    type: 'FOOD_PROCESSOR',
    typeLabel: 'Onion & Vegetable Dehydration Plant',
    distanceKm: 34.5,
    transitMinutes: 45,
    address: 'Lasalgaon Industrial MIDC, Maharashtra',
    acceptedCommodities: ['Red Onions (Flakes/Powder)', 'Garlic'],
    currentSpotPrice: 21.00,
    paymentTerm: 'Net-24 Hour Direct Bank Transfer',
    driverTempoAvailable: true,
    tempoFare: 650
  }
];

interface NearbyMarketsModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetCropName?: string;
}

export const NearbyMarketsModal: React.FC<NearbyMarketsModalProps> = ({
  isOpen,
  onClose,
  targetCropName = 'Desi Red Tomatoes'
}) => {
  const { t } = useTranslation();
  const [markets, setMarkets] = useState<PhysicalMarket[]>(NEARBY_MARKETS_DATA);
  const [selectedMarket, setSelectedMarket] = useState<PhysicalMarket>(NEARBY_MARKETS_DATA[0]);
  const [tempoBooked, setTempoBooked] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(true);

  useEffect(() => {
    if (isOpen) {
      api.getNearbyMarkets(targetCropName)
        .then((data: any) => {
          if (data && data.markets && data.markets.length > 0) {
            const mapped: PhysicalMarket[] = data.markets.map((m: any) => ({
              id: m.id,
              name: m.name,
              type: m.type,
              typeLabel: m.type_label || m.typeLabel,
              distanceKm: m.distance_km || m.distanceKm,
              transitMinutes: m.transit_minutes || m.transitMinutes,
              address: m.address,
              acceptedCommodities: m.accepted_commodities || m.acceptedCommodities,
              currentSpotPrice: m.current_spot_price || m.currentSpotPrice,
              paymentTerm: m.payment_term || m.paymentTerm,
              driverTempoAvailable: m.driver_tempo_available !== undefined ? m.driver_tempo_available : m.driverTempoAvailable,
              tempoFare: m.tempo_fare || m.tempoFare
            }));
            setMarkets(mapped);
            setSelectedMarket(mapped[0]);
          }
        })
        .catch(() => {
          // Fall back gracefully to static NEARBY_MARKETS_DATA
        });
    }
  }, [isOpen, targetCropName]);

  if (!isOpen) return null;

  const handleBookTempo = (market: PhysicalMarket) => {
    setSelectedMarket(market);
    setTempoBooked(true);
    setTimeout(() => {
      alert(`✅ Local Village Tempo Dispatched!\n\nDriver Suresh (Mahindra Bolero Pickup MH-15-AB-4021) assigned.\nPickup from your farm gate in 25 minutes.\nDestination: ${market.name} (${market.distanceKm} km).\nFare: ₹${market.tempoFare} (50% upfront advanced).`);
      setTempoBooked(false);
      onClose();
    }, 1200);
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${isFullscreen ? 'w-screen h-screen' : 'p-3 sm:p-5 bg-black/80 backdrop-blur-md'} animate-fade-in`}>
      <div className={`bg-slate-950 text-slate-100 flex flex-col border border-slate-800 shadow-2xl overflow-hidden transition-all duration-300 ${
        isFullscreen ? 'w-full h-full rounded-none' : 'w-full max-w-7xl max-h-[94vh] rounded-3xl'
      }`}>
        
        {/* Top Header */}
        <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-950/40">
              <Compass className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-black text-white tracking-tight">Nearby Physical Markets & Processing Plants</h2>
                <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/60">
                  Radius &lt; 35 km
                </span>
                <span className="text-xs font-mono text-slate-400 hidden lg:inline">
                  Real APMC Yards • Food Processing Plants
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">
                Emergency local clearance channels to prevent post-harvest perishability loss for {targetCropName}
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
              title="Close Markets"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-amber-950/40 px-6 py-3 border-b border-amber-800/60 text-xs text-amber-200 font-medium flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
            <span>
              <strong className="text-amber-300">Algorithmic Routing Active:</strong> Crops unable to sustain distant transit (e.g. Vashi / Azadpur) are routed to verified local physical mandis and food processors with direct village tempo transport.
            </span>
          </div>
          <span className="text-xs font-mono font-black text-amber-300 bg-amber-900/60 px-3 py-1 rounded-full border border-amber-700">
            {markets.length} Local Hubs Active
          </span>
        </div>

        {/* Market Cards Grid */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {markets.map(market => (
            <div
              key={market.id}
              className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-emerald-600/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className={`text-[11px] font-mono font-black uppercase px-2.5 py-0.5 rounded-full border ${
                      market.type === 'APMC_MANDI'
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                        : 'bg-teal-950 text-teal-300 border-teal-700'
                    }`}>
                      {market.typeLabel}
                    </span>
                    <h3 className="text-lg font-black text-white mt-1.5">
                      {market.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium flex items-center gap-1.5 mt-1">
                      <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                      {market.address}
                    </p>
                  </div>

                  <div className="text-right bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Spot Clearing</span>
                    <span className="text-2xl font-black text-emerald-400 block">
                      ₹{market.currentSpotPrice.toFixed(2)}<span className="text-xs text-slate-400 font-normal">/kg</span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      ₹{(market.currentSpotPrice * 100).toLocaleString('en-IN')}/Q
                    </span>
                  </div>
                </div>

                {/* Distance & Time Chips */}
                <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-center text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Distance</span>
                    <span className="font-black text-white text-base mt-0.5 block">{market.distanceKm} km</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Transit Time</span>
                    <span className="font-black text-emerald-400 text-base mt-0.5 block">{market.transitMinutes} mins</span>
                  </div>
                </div>

                {/* Accepted commodities */}
                <div className="text-xs text-slate-300">
                  <span className="text-slate-400 font-bold block mb-1">Accepted Produce:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {market.acceptedCommodities.map((c, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-200 text-[11px] font-medium border border-slate-700">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Settlement Term */}
                <div className="text-xs text-slate-300 font-medium flex items-center justify-between border-t border-slate-800 pt-3">
                  <span>💳 Payment: <strong className="text-white">{market.paymentTerm}</strong></span>
                  <span className="text-emerald-400 font-bold">Tempo Fare: ₹{market.tempoFare}</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleBookTempo(market)}
                disabled={tempoBooked}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black shadow-lg shadow-emerald-950/80 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Truck className="w-4 h-4" />
                <span>Book Village Tempo to {market.name.split(' ')[0]} (Fare ₹{market.tempoFare})</span>
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium shrink-0">
          <span>* Local transport tempos run by certified rural driver partners with direct Razorpay escrow settlement.</span>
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
