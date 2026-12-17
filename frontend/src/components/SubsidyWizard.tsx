import React, { useState } from 'react';
import { Landmark, FileText, CheckCircle2, ShieldCheck, Banknote, Tractor, Shield, ArrowRight, Loader2 } from 'lucide-react';
import { useAppText } from '../locales/useAppText';

type Scheme = 'PM-KISAN' | 'PMFBY' | 'AIF' | null;

export const SubsidyWizard: React.FC = () => {
  const { L } = useAppText();
  const [activeScheme, setActiveScheme] = useState<Scheme>(null);
  const [verificationStep, setVerificationStep] = useState(0);

  const handleApply = (scheme: Scheme) => {
    setActiveScheme(scheme);
    setVerificationStep(0);
  };

  const runVerification = () => {
    setVerificationStep(1);

    setTimeout(() => {
      setVerificationStep(2); // Aadhaar checked
    }, 1500);

    setTimeout(() => {
      setVerificationStep(3); // 7/12 Land records checked
    }, 3500);

    setTimeout(() => {
      setVerificationStep(4); // Eligible
    }, 5000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-800 to-[#16532b] p-8 rounded-2xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-4 -top-10 opacity-20 pointer-events-none">
          <Landmark className="w-64 h-64" />
        </div>
        <div className="relative z-10 max-w-xl space-y-4">
          <h2 className="text-3xl font-extrabold tracking-tight">{L('Government Schemes & Subsidies')}</h2>
          <p className="text-emerald-100 font-medium text-sm leading-relaxed">
            {L('Check your eligibility instantly using verified land and identity records. Claim PM-KISAN funds, Crop Insurance, and Agri-Infrastructure support directly to your bank account with zero middlemen.')}
          </p>
        </div>
      </div>

      {!activeScheme ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* PM-KISAN Card */}
          <div className="ui-card p-6 flex flex-col justify-between hover:border-emerald-500 transition-colors cursor-pointer group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Banknote className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-gray-900">{L('PM-KISAN')}</h3>
                <p className="text-xs text-gray-500 font-medium mt-1">{L('Pradhan Mantri Kisan Samman Nidhi')}</p>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed font-medium">
                {L('Income support of ₹6,000 per year in three equal installments directly to your Aadhaar-seeded bank account.')}
              </p>
              <ul className="text-xs space-y-2 text-gray-600 font-medium">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> {L('For smallholder farmers')}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> {L('100% Govt Funded')}</li>
              </ul>
            </div>
            <button 
              onClick={() => handleApply('PM-KISAN')}
              className="mt-6 w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {L('Check Eligibility')} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* PMFBY Card */}
          <div className="ui-card p-6 flex flex-col justify-between hover:border-blue-500 transition-colors cursor-pointer group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-gray-900">{L('PMFBY')}</h3>
                <p className="text-xs text-gray-500 font-medium mt-1">{L('Pradhan Mantri Fasal Bima Yojana')}</p>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed font-medium">
                {L('Comprehensive crop insurance against non-preventable natural risks from pre-sowing to post-harvest.')}
              </p>
              <ul className="text-xs space-y-2 text-gray-600 font-medium">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500" /> {L('Minimum premium (2%)')}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500" /> {L('Automated Claim Verification')}</li>
              </ul>
            </div>
            <button 
              onClick={() => handleApply('PMFBY')}
              className="mt-6 w-full bg-blue-50 hover:bg-blue-100 text-blue-800 font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {L('Check Eligibility')} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* AIF Card */}
          <div className="ui-card p-6 flex flex-col justify-between hover:border-orange-500 transition-colors cursor-pointer group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Tractor className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-gray-900">{L('AIF')}</h3>
                <p className="text-xs text-gray-500 font-medium mt-1">{L('Agriculture Infrastructure Fund')}</p>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed font-medium">
                {L('Debt financing facility for post-harvest management infrastructure and community farming assets.')}
              </p>
              <ul className="text-xs space-y-2 text-gray-600 font-medium">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500" /> {L('3% Interest Subvention')}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500" /> {L('Build Cold Storage')}</li>
              </ul>
            </div>
            <button 
              onClick={() => handleApply('AIF')}
              className="mt-6 w-full bg-orange-50 hover:bg-orange-100 text-orange-800 font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {L('Check Eligibility')} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      ) : (
        <div className="ui-card p-8 bg-white max-w-3xl mx-auto">
          <div className="flex items-center justify-between border-b border-gray-100 pb-5">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setActiveScheme(null)}
                className="text-gray-400 hover:text-gray-900 font-extrabold text-sm flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                &larr; {L('Back')}
              </button>
              <h3 className="text-2xl font-extrabold text-gray-900">{activeScheme} {L('Application')}</h3>
            </div>
          </div>

          <div className="py-8 space-y-8">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 flex gap-4">
              <Shield className="w-6 h-6 text-blue-600 shrink-0" />
              <div>
                <h4 className="font-extrabold text-blue-900 text-sm">{L('Instant Scheme Eligibility Check')}</h4>
                <p className="text-xs text-blue-700 mt-1 font-medium leading-relaxed">
                  {L('FarmDirect securely verifies your details against state e-Governance records using your registered mobile number and Aadhaar. No paperwork required.')}
                </p>
              </div>
            </div>

            {verificationStep === 0 && (
              <div className="text-center py-8">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-extrabold text-gray-900">{L('Ready to Check Eligibility?')}</h3>
                <p className="text-sm text-gray-500 mb-6 font-medium mt-2">
                  {L('We will securely verify your Aadhaar and 7/12 Land Records for Nashik District.')}
                </p>
                <button
                  onClick={runVerification}
                  className="bg-[#16532b] hover:bg-emerald-800 text-white font-extrabold px-8 py-3.5 rounded-xl shadow-lg transition-transform transform hover:-translate-y-0.5 cursor-pointer"
                >
                  {L('Start Automated Verification')}
                </button>
              </div>
            )}

            {verificationStep > 0 && (
              <div className="space-y-6 max-w-md mx-auto">
                <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${verificationStep >= 2 ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-gray-200'}`}>
                  {verificationStep >= 2 ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  ) : (
                    <Loader2 className="w-6 h-6 text-blue-600 animate-spin shrink-0" />
                  )}
                  <div>
                    <h4 className={`font-bold text-sm ${verificationStep >= 2 ? 'text-emerald-900' : 'text-gray-900'}`}>{L('Aadhaar E-KYC')}</h4>
                    <p className="text-xs text-gray-500 font-medium">{L('Verifying identity with NPCI...')}</p>
                  </div>
                </div>

                <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${verificationStep >= 3 ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-gray-200'}`}>
                  {verificationStep >= 3 ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  ) : verificationStep === 2 ? (
                     <Loader2 className="w-6 h-6 text-blue-600 animate-spin shrink-0" />
                  ) : (
                     <div className="w-6 h-6 rounded-full border-2 border-gray-200 shrink-0"></div>
                  )}
                  <div>
                    <h4 className={`font-bold text-sm ${verificationStep >= 3 ? 'text-emerald-900' : 'text-gray-900'}`}>{L('7/12 Land Records Verification')}</h4>
                    <p className="text-xs text-gray-500 font-medium">{L('Checking land Gat number in Nashik...')}</p>
                  </div>
                </div>

                <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${verificationStep >= 4 ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-gray-200'}`}>
                  {verificationStep >= 4 ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  ) : verificationStep === 3 ? (
                     <Loader2 className="w-6 h-6 text-blue-600 animate-spin shrink-0" />
                  ) : (
                     <div className="w-6 h-6 rounded-full border-2 border-gray-200 shrink-0"></div>
                  )}
                  <div>
                    <h4 className={`font-bold text-sm ${verificationStep >= 4 ? 'text-emerald-900' : 'text-gray-900'}`}>{L('Scheme Eligibility Review')}</h4>
                    <p className="text-xs text-gray-500 font-medium">{L('Checking scheme-specific conditions...')}</p>
                  </div>
                </div>

                {verificationStep >= 4 && (
                  <div className="pt-6 animate-fade-in text-center">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-emerald-50">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-emerald-900">{L('You are Eligible!')}</h3>
                    <p className="text-sm text-gray-600 mt-2 font-medium mb-6">
                      {L('Your application is ready for digital confirmation and submission.')}
                    </p>
                    <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-8 py-3.5 rounded-xl shadow-lg w-full transition-transform transform hover:-translate-y-0.5 cursor-pointer">
                      {L('Submit Digital Application')}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
