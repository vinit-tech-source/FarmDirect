import React, { useEffect } from 'react';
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
