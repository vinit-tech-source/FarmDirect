import React, { useState } from 'react';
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

  const handleVerify = async (e) => {
    e.preventDefault();
    const success = await login(phone, role, otp);
    if(success) {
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
