import React from 'react';
import { MarketRatesDashboard } from './MarketRatesDashboard';

export const MarketRatesView: React.FC = () => {
  return (
    <div className="w-full -mx-4 sm:-mx-6 lg:-mx-8 -my-6">
      <MarketRatesDashboard isEmbedded={true} />
    </div>
  );
};
