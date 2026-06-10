import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut } from 'lucide-react';

export default function WholesalerHome() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Hello, {user?.name}</h1>
          <p className="text-gray-600 text-sm">{user?.businessName} - {user?.city}</p>
        </div>
        <button onClick={logout} className="p-2 text-red-600 rounded-full bg-red-50">
          <LogOut size={20} />
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border-l-4 border-amber shadow-sm mb-6">
        <p className="text-sm text-gray-500">Total Purchases</p>
        <p className="text-xl font-bold text-gray-900">{user?.totalPurchases || 0} Orders</p>
      </div>

      <div className="flex-1">
        <h2 className="text-lg font-bold mb-4">Available Crops</h2>
        <button onClick={() => navigate('/wholesaler/marketplace')} className="w-full bg-white rounded-xl p-6 text-center shadow-sm border border-green-200 hover:border-green-primary transition-all group">
          <p className="text-lg font-bold text-green-deep group-hover:text-green-primary">Browse Marketplace &rarr;</p>
          <p className="text-sm text-gray-500 mt-1">View fresh crops from direct farmers</p>
        </button>
      </div>
    </div>
  );
}
