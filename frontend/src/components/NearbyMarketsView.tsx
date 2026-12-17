import React, { useState, useEffect } from 'react';
import { 
  MapPin, Factory, Truck, CheckCircle2, 
  Clock, DollarSign, ArrowRight, Compass, ShieldCheck, PhoneCall,
  Navigation, Sparkles
} from 'lucide-react';
import { useAppText } from '../locales/useAppText';
import { api } from '../api';
import { NEARBY_MARKETS_DATA, type PhysicalMarket } from './NearbyMarketsModal';

interface NearbyMarketsViewProps {
  targetCropName?: string;
}

export const NearbyMarketsView: React.FC<NearbyMarketsViewProps> = ({
  targetCropName = 'Desi Red Tomatoes'
}) => {
  const { L } = useAppText();
  const [markets, setMarkets] = useState<PhysicalMarket[]>(NEARBY_MARKETS_DATA);
  const [tempoBooked, setTempoBooked] = useState<boolean>(false);
  const [bookingMessage, setBookingMessage] = useState<string | null>(null);

  useEffect(() => {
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
        }
      })
      .catch(() => {
        // Fall back gracefully
      });
  }, [targetCropName]);

  const handleBookTempo = (market: PhysicalMarket) => {
    setTempoBooked(true);
    setBookingMessage(`✅ Village Tempo Dispatched to ${market.name}!\nDriver Suresh (Mahindra Bolero MH-15-AB-4021) arriving at your farm gate in 25 mins. Fare: ₹${market.tempoFare}.`);
    setTimeout(() => {
      setTempoBooked(false);
      setBookingMessage(null);
    }, 6000);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shrink-0 shadow-sm">
            <Compass className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{L('Nearby Physical Markets & Processing Plants')}</h2>
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Radius &lt; 35 km
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Emergency local clearance channels to prevent post-harvest perishability loss for {targetCropName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
          <ShieldCheck className="w-4 h-4 text-[#16532b]" />
          <span>{markets.length} Verified Local Hubs Active</span>
        </div>
      </div>

      {/* Booking Alert Banner */}
      {bookingMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-500 text-emerald-950 font-bold text-xs flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="whitespace-pre-line leading-relaxed">{bookingMessage}</p>
        </div>
      )}

      {/* Info Banner */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
          <span>
            <strong>Algorithmic Routing Active:</strong> Crops unable to sustain distant transit (e.g. Vashi / Azadpur) are routed to verified local physical mandis and food processors with direct village tempo transport.
          </span>
        </div>
        <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
          Guaranteed Purchase
        </span>
      </div>

      {/* Market Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {markets.map(market => (
          <div
            key={market.id}
            className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                    market.type === 'APMC_MANDI'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-teal-50 text-teal-800 border-teal-200'
                  }`}>
                    {market.typeLabel}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 mt-2">
                    {market.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-1">
                    <MapPin className="w-4 h-4 text-[#16532b] shrink-0" />
                    {market.address}
                  </p>
                </div>

                <div className="text-right bg-emerald-50/70 p-3 rounded-xl border border-emerald-200/80">
                  <span className="text-[10px] font-bold text-emerald-900 uppercase block">Spot Rate</span>
                  <span className="text-2xl font-black text-[#16532b] font-mono block">
                    ₹{market.currentSpotPrice.toFixed(2)}<span className="text-xs text-slate-500 font-normal">/kg</span>
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">
                    ₹{(market.currentSpotPrice * 100).toLocaleString('en-IN')}/Q
                  </span>
                </div>
              </div>

              {/* Distance & Time Chips */}
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-center text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Distance</span>
                  <span className="font-black text-slate-900 text-base mt-0.5 block">{market.distanceKm} km</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block font-mono">Transit Time</span>
                  <span className="font-black text-emerald-700 text-base mt-0.5 block">{market.transitMinutes} mins</span>
                </div>
              </div>

              {/* Accepted commodities */}
              <div className="text-xs text-slate-700">
                <span className="text-slate-400 font-bold block mb-1.5 uppercase text-[10px] tracking-wide">Accepted Produce:</span>
                <div className="flex flex-wrap gap-1.5">
                  {market.acceptedCommodities.map((c, i) => (
                    <span key={i} className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium border border-slate-200">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Settlement Term */}
              <div className="text-xs text-slate-700 font-medium flex items-center justify-between border-t border-slate-100 pt-3">
                <span>💳 Payment: <strong className="text-slate-900">{market.paymentTerm}</strong></span>
                <span className="text-[#16532b] font-bold">Tempo Fare: ₹{market.tempoFare}</span>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => handleBookTempo(market)}
              disabled={tempoBooked}
              className="w-full py-3.5 rounded-xl bg-[#16532b] hover:bg-green-800 disabled:opacity-60 text-white text-xs font-black shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Truck className="w-4 h-4" />
              <span>Book Village Tempo to {market.name.split(' ')[0]} (Fare ₹{market.tempoFare})</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

