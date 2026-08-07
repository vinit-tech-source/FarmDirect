import React from 'react';
import { useTranslation } from 'react-i18next';
import { TrendingUp, TrendingDown, Minus, Calendar, BarChart2 } from 'lucide-react';

const mockRates = [
  {
    id: 1,
    crop: 'Tomato (Desi)',
    icon: '🍅',
    today: 18.50,
    yesterday: 16.00,
    monthAgo: 22.00
  },
  {
    id: 2,
    crop: 'Onion (Red)',
    icon: '🧅',
    today: 24.00,
    yesterday: 23.50,
    monthAgo: 18.00
  },
  {
    id: 3,
    crop: 'Potato',
    icon: '🥔',
    today: 14.00,
    yesterday: 14.00,
    monthAgo: 12.50
  },
  {
    id: 4,
    crop: 'Wheat',
    icon: '🌾',
    today: 28.00,
    yesterday: 28.50,
    monthAgo: 26.00
  },
  {
    id: 5,
    crop: 'Cotton',
    icon: '☁️',
    today: 75.00,
    yesterday: 73.00,
    monthAgo: 68.00
  }
];

export const MarketRatesView: React.FC = () => {
  const { t } = useTranslation();

  const getTrend = (current: number, previous: number) => {
    if (current > previous) return <div className="flex items-center gap-1 text-green-700 bg-green-100 px-2 py-1 rounded-lg text-xs font-bold"><TrendingUp className="w-3 h-3" /> +{((current - previous) / previous * 100).toFixed(1)}%</div>;
    if (current < previous) return <div className="flex items-center gap-1 text-red-700 bg-red-100 px-2 py-1 rounded-lg text-xs font-bold"><TrendingDown className="w-3 h-3" /> {((current - previous) / previous * 100).toFixed(1)}%</div>;
    return <div className="flex items-center gap-1 text-gray-500 bg-gray-100 px-2 py-1 rounded-lg text-xs font-bold"><Minus className="w-3 h-3" /> 0.0%</div>;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fade-in-up">
      <div className="flex items-center gap-5 border-b border-gray-200 pb-6 mb-8">
        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 shadow-sm">
          <BarChart2 className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-gray-900">{t('market.live_rates', 'Live Market Rates')}</h2>
          <p className="text-base text-gray-500 font-semibold mt-1">{t('market.live_rates_desc', 'Track wholesale prices across eNAM and FarmDirect to maximize your profits.')}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-8 py-6 text-sm font-black text-gray-800 uppercase tracking-widest">{t('market.crop', 'Commodity')}</th>
                <th className="px-8 py-6 text-sm font-black text-gray-800 uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    {t('market.today', 'Today (Live)')}
                  </div>
                </th>
                <th className="px-8 py-6 text-sm font-black text-gray-800 uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {t('market.yesterday', 'Yesterday')}
                  </div>
                </th>
                <th className="px-8 py-6 text-sm font-black text-gray-800 uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {t('market.month_ago', '1 Month Ago')}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockRates.map((rate) => (
                <tr key={rate.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-2xl shadow-inner border border-gray-200">
                        {rate.icon}
                      </div>
                      <span className="text-xl font-extrabold text-gray-900">{rate.crop}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-[#16532b]">₹{rate.today.toFixed(2)}</span>
                      {getTrend(rate.today, rate.yesterday)}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-gray-700">₹{rate.yesterday.toFixed(2)}</span>
                      {getTrend(rate.yesterday, rate.monthAgo)}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xl font-bold text-gray-500">₹{rate.monthAgo.toFixed(2)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
