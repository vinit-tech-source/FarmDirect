# -*- coding: utf-8 -*-
import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"

files = {
    "pages/auth/Splash.jsx": """import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/role');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-deep text-white">
      <div className="animate-bounce-in flex flex-col items-center">
        <Leaf size={80} className="mb-4 text-amber" fill="currentColor" />
        <h1 className="text-4xl font-bold tracking-tight">FarmDirect</h1>
        <p className="mt-2 text-lg text-green-100 font-medium">Khet se Market Tak - Seedha</p>
      </div>
    </div>
  );
}
""",
    "pages/auth/RoleSelection.jsx": """import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Tractor, Store } from 'lucide-react';

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-50 p-6 animate-fade-in">
      <div className="w-full max-w-md flex flex-col items-center mt-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to FarmDirect</h1>
        <p className="text-gray-600 mb-10">Choose your role to get started</p>

        <button 
          onClick={() => navigate('/login?role=farmer')}
          className="w-full bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col items-center gap-4 mb-6 hover:border-green-primary hover:shadow-md transition-all"
        >
          <div className="bg-green-pale p-4 rounded-full">
            <Tractor size={40} className="text-green-primary" />
          </div>
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900">I am a Farmer</h2>
            <p className="text-sm text-gray-500 mt-1">Sell crops directly to wholesalers</p>
          </div>
        </button>

        <button 
          onClick={() => navigate('/login?role=wholesaler')}
          className="w-full bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col items-center gap-4 hover:border-amber hover:shadow-md transition-all"
        >
          <div className="bg-amber-light p-4 rounded-full">
            <Store size={40} className="text-amber" />
          </div>
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900">I am a Wholesaler</h2>
            <p className="text-sm text-gray-500 mt-1">Buy fresh crops directly from farms</p>
          </div>
        </button>
      </div>
    </div>
  );
}
""",
    "pages/auth/Login.jsx": """import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft } from 'lucide-react';

export default function Login() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role') || 'farmer';
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    if(phone.length >= 10) setOtpSent(true);
  };

  const handleVerify = (e) => {
    e.preventDefault();
    if(otp === '1234') {
      login(phone, role);
      navigate(`/${role}`);
    } else {
      alert("Invalid OTP! Try 1234");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-6 animate-slide-up">
      <button onClick={() => navigate(-1)} className="p-2 -ml-2 mb-6 self-start text-gray-600">
        <ArrowLeft size={24} />
      </button>

      <div className="w-full max-w-md mx-auto flex-1">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {otpSent ? 'Verify Phone' : 'Enter Phone Number'}
        </h1>
        <p className="text-gray-600 mb-8">
          {otpSent ? `Enter the 4-digit OTP sent to +91 ${phone}` : 'We will send you an OTP to verify your number'}
        </p>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <div className="flex border border-gray-300 rounded-lg overflow-hidden bg-white">
                <span className="flex items-center px-4 bg-gray-50 text-gray-500 border-r border-gray-300">
                  +91
                </span>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="flex-1 p-3 outline-none"
                  maxLength="10"
                  required
                />
              </div>
            </div>
            <button 
              type="submit"
              className="w-full bg-green-primary text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-deep transition-colors"
            >
              Get OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP (Try 1234)</label>
              <input 
                type="text" 
                value={otp}
                onChange={e => setOtp(e.target.value)}
                placeholder="1234"
                className="w-full p-3 border border-gray-300 rounded-lg outline-none bg-white text-center text-2xl tracking-widest"
                maxLength="4"
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-green-primary text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-deep transition-colors"
            >
              Verify & Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
""",
    "pages/farmer/FarmerHome.jsx": """import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut } from 'lucide-react';

export default function FarmerHome() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Hello, {user?.name}</h1>
          <p className="text-gray-600 text-sm">{user?.farmName} - {user?.city}</p>
        </div>
        <button onClick={logout} className="p-2 text-red-600 rounded-full bg-red-50">
          <LogOut size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-4 rounded-xl border-l-4 border-green-primary shadow-sm">
          <p className="text-sm text-gray-500">Total Earned</p>
          <p className="text-xl font-bold text-gray-900">₹{user?.totalEarned?.toLocaleString() || '0'}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border-l-4 border-amber shadow-sm">
          <p className="text-sm text-gray-500">Active Listings</p>
          <p className="text-xl font-bold text-gray-900">2</p>
        </div>
      </div>

      <div className="flex-1">
        <h2 className="text-lg font-bold mb-4">Your Recent Listings</h2>
        <div className="bg-white rounded-xl p-6 text-center text-gray-500 shadow-sm border border-gray-100">
          No listings to show yet.
        </div>
      </div>

      <button className="fixed bottom-6 left-6 right-6 bg-green-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-green-primary/30">
        + List New Crop
      </button>
    </div>
  );
}
""",
    "pages/wholesaler/WholesalerHome.jsx": """import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut } from 'lucide-react';

export default function WholesalerHome() {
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
        <div className="bg-white rounded-xl p-6 text-center text-gray-500 shadow-sm border border-gray-100">
          Browse marketplace coming soon.
        </div>
      </div>
    </div>
  );
}
"""
}

for path, content in files.items():
    full_path = os.path.join(base_dir, path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Created {path}")
