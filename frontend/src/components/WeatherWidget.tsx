import React, { useState, useEffect } from 'react';
import { 
  CloudSun, CloudRain, Sun, Wind, Droplets, Compass, 
  AlertTriangle, CheckCircle, RefreshCw, MapPin, ChevronRight
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { api } from '../api';

interface WeatherData {
  city: string;
  state: string;
  temp: number;
  feelsLike: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Rainy' | 'Humid';
  humidity: number;
  windSpeed: number;
  precipitationChance: number;
  uvIndex: number;
  transitRisk: 'LOW' | 'MODERATE' | 'HIGH';
  advisory: string;
  forecast: Array<{
    day: string;
    temp: number;
    condition: 'Sunny' | 'Partly Cloudy' | 'Rainy';
    rainChance: number;
  }>;
}

const REGION_WEATHER: Record<string, WeatherData> = {
  'Nashik': {
    city: 'Nashik',
    state: 'Maharashtra',
    temp: 29,
    feelsLike: 31,
    condition: 'Partly Cloudy',
    humidity: 62,
    windSpeed: 14,
    precipitationChance: 15,
    uvIndex: 7,
    transitRisk: 'MODERATE',
    advisory: 'Optimal harvest window: Pick Category C produce (Tomatoes/Leafy greens) before 10:30 AM to prevent thermal shock in transit.',
    forecast: [
      { day: 'Wed', temp: 30, condition: 'Partly Cloudy', rainChance: 10 },
      { day: 'Thu', temp: 32, condition: 'Sunny', rainChance: 5 },
      { day: 'Fri', temp: 28, condition: 'Rainy', rainChance: 65 }
    ]
  },
  'Pune': {
    city: 'Pune',
    state: 'Maharashtra',
    temp: 27,
    feelsLike: 28,
    condition: 'Sunny',
    humidity: 55,
    windSpeed: 11,
    precipitationChance: 5,
    uvIndex: 8,
    transitRisk: 'LOW',
    advisory: 'Excellent dry transit conditions. Low humidity preserves Onion & Potato shelf life for extended warehouse storage.',
    forecast: [
      { day: 'Wed', temp: 28, condition: 'Sunny', rainChance: 5 },
      { day: 'Thu', temp: 29, condition: 'Sunny', rainChance: 10 },
      { day: 'Fri', temp: 30, condition: 'Partly Cloudy', rainChance: 20 }
    ]
  },
  'Mumbai / Vashi APMC': {
    city: 'Mumbai / Vashi',
    state: 'Maharashtra',
    temp: 33,
    feelsLike: 37,
    condition: 'Humid',
    humidity: 82,
    windSpeed: 19,
    precipitationChance: 30,
    uvIndex: 9,
    transitRisk: 'HIGH',
    advisory: 'High coastal humidity increases fungal decay risks. All inbound trucks must ensure tarpaulin ventilation.',
    forecast: [
      { day: 'Wed', temp: 33, condition: 'Humid', rainChance: 30 },
      { day: 'Thu', temp: 34, condition: 'Humid', rainChance: 25 },
      { day: 'Fri', temp: 32, condition: 'Rainy', rainChance: 55 }
    ]
  },
  'Satara': {
    city: 'Satara',
    state: 'Maharashtra',
    temp: 26,
    feelsLike: 26,
    condition: 'Partly Cloudy',
    humidity: 58,
    windSpeed: 13,
    precipitationChance: 20,
    uvIndex: 6,
    transitRisk: 'LOW',
    advisory: 'Mild temperatures ideal for harvesting strawberries and exotic vegetables. Minimal spoilage risk during transport.',
    forecast: [
      { day: 'Wed', temp: 26, condition: 'Partly Cloudy', rainChance: 15 },
      { day: 'Thu', temp: 27, condition: 'Sunny', rainChance: 10 },
      { day: 'Fri', temp: 25, condition: 'Rainy', rainChance: 45 }
    ]
  }
};

export const WeatherWidget: React.FC = () => {
  const { t } = useTranslation();
  const [selectedCity, setSelectedCity] = useState<string>('Nashik');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [showForecast, setShowForecast] = useState<boolean>(false);
  const [liveWeather, setLiveWeather] = useState<WeatherData | null>(null);

  const loadLiveWeather = async (city: string, refresh: boolean = false) => {
    setIsRefreshing(true);
    try {
      const res = await api.getWeather(city, refresh);
      setLiveWeather({
        city: res.city || city,
        state: res.state || 'Maharashtra',
        temp: Math.round(Number(res.temperature_c ?? 26)),
        feelsLike: Math.round(Number(res.feels_like_c ?? res.temperature_c ?? 26)),
        condition: (res.condition as any) || 'Partly Cloudy',
        humidity: Number(res.humidity_percent ?? 45),
        windSpeed: Math.round(Number(res.wind_speed_kmh ?? 10)),
        precipitationChance: Number(res.precipitation_chance ?? 0),
        uvIndex: Number(res.uv_index ?? 6),
        transitRisk: (res.transit_decay_risk as 'LOW' | 'MODERATE' | 'HIGH') || 'LOW',
        advisory: res.advisory || 'Live Open-Meteo conditions nominal for highway dispatch.',
        forecast: Array.isArray(res.forecast_3day)
          ? res.forecast_3day.map((f: any) => ({
              day: f.day,
              temp: Math.round(Number(f.temp)),
              condition: f.condition || 'Sunny',
              rainChance: Number(f.rain_chance ?? f.rainChance ?? 0)
            }))
          : (REGION_WEATHER[city] || REGION_WEATHER['Nashik']).forecast
      });
    } catch {
      setLiveWeather(REGION_WEATHER[city] || REGION_WEATHER['Nashik']);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadLiveWeather(selectedCity, false);
  }, [selectedCity]);

  const weather = liveWeather || REGION_WEATHER[selectedCity] || REGION_WEATHER['Nashik'];

  const handleRefresh = () => {
    loadLiveWeather(selectedCity, true);
  };

  const getConditionIcon = (condition: string) => {
    switch (condition) {
      case 'Sunny':
        return <Sun className="w-8 h-8 text-amber-400 animate-spin-slow" />;
      case 'Rainy':
        return <CloudRain className="w-8 h-8 text-blue-400 animate-bounce" />;
      case 'Humid':
        return <Droplets className="w-8 h-8 text-teal-400" />;
      default:
        return <CloudSun className="w-8 h-8 text-amber-300" />;
    }
  };

  const getRiskBadge = (risk: 'LOW' | 'MODERATE' | 'HIGH') => {
    switch (risk) {
      case 'LOW':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-300" />
            {t('weather.low_transit_risk', 'Low Transit Decay Risk')}
          </span>
        );
      case 'MODERATE':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-400/30">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
            {t('weather.moderate_transit_risk', 'Moderate Transit Decay Risk')}
          </span>
        );
      case 'HIGH':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black bg-rose-500/20 text-rose-300 border border-rose-400/30">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-300" />
            {t('weather.high_transit_risk', 'High Thermal Decay Risk')}
          </span>
        );
    }
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#0f3d1f] via-[#16532b] to-[#1e7a3f] text-white p-5 lg:p-6 shadow-xl relative overflow-hidden border border-emerald-600/30">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar: Region Select + Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-3 relative z-10 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-300" />
          <select 
            value={selectedCity} 
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-white/10 hover:bg-white/15 text-white font-extrabold text-sm rounded-lg px-2.5 py-1 border border-white/20 outline-none cursor-pointer transition-all"
          >
            {['Nashik', 'Lasalgaon', 'Pune', 'Mumbai / Vashi APMC', 'Satara'].map(city => (
              <option key={city} value={city} className="text-gray-900 font-bold bg-white">
                {city}
              </option>
            ))}
          </select>
          <span className="text-xs text-emerald-200/80 font-medium">({weather.state})</span>
        </div>

        <div className="flex items-center gap-2">
          {getRiskBadge(weather.transitRisk)}
          <button 
            onClick={handleRefresh}
            title="Refresh Live Weather"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-emerald-300' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Temperature & Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-5 relative z-10">
        
        {/* Left: Temp and condition */}
        <div className="md:col-span-5 flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-inner flex items-center justify-center">
            {getConditionIcon(weather.condition)}
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl lg:text-5xl font-black tracking-tight">{weather.temp}°C</span>
              <span className="text-xs text-emerald-200 font-semibold">Feels {weather.feelsLike}°C</span>
            </div>
            <p className="text-sm font-bold text-emerald-100">{weather.condition}</p>
          </div>
        </div>

        {/* Center: Live Climate Metrics */}
        <div className="md:col-span-7 grid grid-cols-3 gap-2.5">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 flex flex-col items-center text-center">
            <Droplets className="w-4 h-4 text-emerald-300 mb-1" />
            <span className="text-[10px] uppercase font-bold text-emerald-200 tracking-wider">{t('weather.humidity', 'Humidity')}</span>
            <span className="text-base font-extrabold text-white mt-0.5">{weather.humidity}%</span>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 flex flex-col items-center text-center">
            <Wind className="w-4 h-4 text-emerald-300 mb-1" />
            <span className="text-[10px] uppercase font-bold text-emerald-200 tracking-wider">{t('weather.wind', 'Wind')}</span>
            <span className="text-base font-extrabold text-white mt-0.5">{weather.windSpeed} km/h</span>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 flex flex-col items-center text-center">
            <CloudRain className="w-4 h-4 text-emerald-300 mb-1" />
            <span className="text-[10px] uppercase font-bold text-emerald-200 tracking-wider">{t('weather.rain_risk', 'Rain Risk')}</span>
            <span className="text-base font-extrabold text-white mt-0.5">{weather.precipitationChance}%</span>
          </div>
        </div>
      </div>

      {/* Advisory & Biological Kinetics Impact Banner */}
      <div className="mt-4 p-3.5 rounded-xl bg-black/20 border border-white/10 flex items-start gap-3 relative z-10 text-xs">
        <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 mt-0.5 shrink-0">
          <Compass className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <span className="font-extrabold text-emerald-300 uppercase tracking-wider text-[10px] block mb-0.5">
            🌾 Agri-Transit & Biological Advisory:
          </span>
          <p className="text-emerald-100/90 leading-relaxed font-medium">
            {weather.advisory}
          </p>
        </div>
        <button 
          onClick={() => setShowForecast(!showForecast)}
          className="text-[11px] font-bold text-emerald-300 hover:text-white flex items-center gap-1 self-center shrink-0 ml-1 underline transition-colors"
        >
          {showForecast ? 'Hide Forecast' : '3-Day Outlook'}
          <ChevronRight className={`w-3 h-3 transition-transform ${showForecast ? 'rotate-90' : ''}`} />
        </button>
      </div>

      {/* Optional 3-Day Outlook Tray */}
      {showForecast && (
        <div className="mt-3.5 pt-3 border-t border-white/10 grid grid-cols-3 gap-3 animate-fade-in-up relative z-10">
          {weather.forecast.map((f, idx) => (
            <div key={idx} className="bg-white/5 rounded-xl p-2.5 text-center border border-white/10">
              <span className="text-xs font-extrabold text-emerald-200 block">{f.day}</span>
              <span className="text-sm font-black text-white my-1 block">{f.temp}°C</span>
              <div className="flex items-center justify-center gap-1 text-[10px] text-emerald-300/90">
                <CloudRain className="w-3 h-3" />
                <span>{f.rainChance}%</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
