import React from 'react';
import { Sprout, ArrowRight, ShieldCheck, Cpu, Activity, FileText } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { useTranslation } from 'react-i18next';

interface LandingPageProps {
  onSelectRole: (role: 'FARMER' | 'WHOLESALER' | 'SANDBOX') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onSelectRole }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-slate-900 text-white font-sans selection:bg-green-500 selection:text-white">
      
      {/* Hero Section with Rich Foliage Green Background matching Screenshot 1 */}
      <div 
        className="relative overflow-hidden bg-gradient-to-b from-[#14532d] via-[#166534] to-[#15803d] shadow-2xl"
        style={{ paddingBottom: '6rem', paddingTop: '1rem' }}
      >
        
        {/* Subtle background foliage texture overlay */}
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-overlay"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1920&q=80')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14532d] via-transparent to-transparent opacity-80 pointer-events-none" />

        {/* Top Navbar */}
        <header className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onSelectRole('FARMER')}>
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#166534] shadow-md font-bold">
              <Sprout className="w-6 h-6" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white">FarmDirect</span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-green-100">
            <button onClick={() => onSelectRole('FARMER')} className="hover:text-white transition-colors">
              {t('landing.farmer_btn', 'For Farmers')}
            </button>
            <button onClick={() => onSelectRole('WHOLESALER')} className="hover:text-white transition-colors">
              {t('landing.wholesaler_btn', 'For Wholesalers')}
            </button>
            <button onClick={() => onSelectRole('SANDBOX')} className="hover:text-white transition-colors flex items-center gap-1.5 text-yellow-300">
              <Activity className="w-4 h-4" /> {t('landing.ai_spoilage_math', 'AI Spoilage Math')}
            </button>
            <button onClick={() => onSelectRole('FARMER')} className="hover:text-white transition-colors">
              {t('landing.login', 'Login')}
            </button>
            <button 
              onClick={() => onSelectRole('FARMER')} 
              className="bg-white text-[#166534] hover:bg-green-50 px-5 py-2.5 rounded-full font-bold shadow-lg transition-transform transform hover:scale-105"
            >
              {t('landing.get_started_free', 'Get Started Free')}
            </button>
            <LanguageSelector />
          </nav>
        </header>

        {/* Main Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center" style={{ paddingTop: '4rem', paddingBottom: '3rem' }}>
          <h1 className="text-5xl sm:text-7xl font-extrabold text-white tracking-tight leading-tight drop-shadow-2xl animate-fade-in-up">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-yellow-300">{t('landing.title', 'Sell Your Crops Directly.')}</span><br />
            {t('landing.subtitle', 'Get the Price You Deserve.')}
          </h1>

          <p className="text-lg sm:text-xl text-green-100 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow" style={{ marginTop: '2rem' }}>
            {t('landing.hero_desc', 'No mandi agents. No middlemen. Connect directly with wholesalers across India and earn what your hard work is worth.')}
          </p>

          {/* Side-by-Side Pill Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <button
              onClick={() => onSelectRole('FARMER')}
              className="group relative overflow-hidden bg-white text-[#166534] hover:text-white font-extrabold px-10 py-4 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all flex items-center justify-center gap-2 text-lg border-2 border-transparent hover:border-green-400 hover:scale-105 duration-300"
            >
              <div className="absolute inset-0 w-0 bg-gradient-to-r from-green-500 to-green-600 transition-all duration-300 ease-out group-hover:w-full -z-10"></div>
              <span>{t('landing.farmer_btn', 'I am a Farmer')}</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onSelectRole('WHOLESALER')}
              className="group relative overflow-hidden bg-white/10 hover:bg-white/20 text-white border-2 border-white/40 font-extrabold px-10 py-4 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.2)] transition-all flex items-center justify-center gap-2 text-lg backdrop-blur-md hover:scale-105 duration-300"
            >
              <span>{t('landing.wholesaler_btn', 'I am a Wholesaler')}</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Stats Glass Pill Box */}
          <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 sm:p-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] animate-float relative z-20 mt-16 group hover:bg-white/15 transition-all duration-500">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/20 text-center">
              <div className="pt-2 sm:pt-0">
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">12,400+</div>
                <div className="text-xs sm:text-sm font-semibold text-green-200 mt-1 uppercase tracking-wider">{t('landing.farmers', 'Farmers')}</div>
              </div>
              <div className="pt-4 sm:pt-0">
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">3,200+</div>
                <div className="text-xs sm:text-sm font-semibold text-green-200 mt-1 uppercase tracking-wider">{t('landing.wholesalers', 'Wholesalers')}</div>
              </div>
              <div className="pt-4 sm:pt-0">
                <div className="text-3xl sm:text-4xl font-extrabold text-orange-400 tracking-tight">₹16.8 Cr</div>
                <div className="text-xs sm:text-sm font-semibold text-green-200 mt-1 uppercase tracking-wider">{t('landing.saved_commissions', 'Saved in Commissions')}</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* How FarmDirect Works Section */}
      <section className="bg-white text-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
          <div className="text-center flex flex-col gap-3 items-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              {t('landing.how_it_works', 'How FarmDirect Works')}
            </h2>
            <p className="text-base text-slate-600 max-w-2xl mx-auto">
              {t('landing.how_desc', "Empowering India's agricultural supply chain with transparent pricing, automated biological decay monitoring, and equal 50/50 logistics split.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            <div className="ui-card p-8 border-t-4 border-t-green-600 flex flex-col gap-4">
              <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center font-extrabold text-2xl">
                1
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">{t('landing.step1_title', 'Farmer Uploads Photo & AI Grades Crop')}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('landing.step1_desc', 'Using simulated **YOLOv8 + OpenCV Computer Vision**, the app scans crop ripeness, detects surface bruises, and computes the initial quality score `F₀` before listing on the national feed.')}
              </p>
            </div>

            <div className="ui-card p-8 border-t-4 border-t-orange-500 flex flex-col gap-4">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-extrabold text-2xl">
                2
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">{t('landing.step2_title', 'Wholesaler Inspects Live Freshness Score')}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('landing.step2_desc', 'Our kinetics formula `F(t) = F₀ × e^-λt` calculates biological spoilage every hour based on harvest timestamp and transit temperature. Wholesalers inspect and bargain directly.')}
              </p>
            </div>

            <div className="ui-card p-8 border-t-4 border-t-blue-600 flex flex-col gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-extrabold text-2xl">
                3
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">{t('landing.step3_title', '50/50 Transport Split via Digital Escrow')}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t('landing.step3_desc', 'Wholesalers deposit `Crop + 100% Transport` into Razorpay Escrow. Driver gets upfront cash advance. Farmer pays exactly 50% transport cost automatically deducted upon safe delivery!')}
              </p>
            </div>
          </div>

          {/* Quick Academic & Demo Links Card */}
          <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full font-bold">
                <ShieldCheck className="w-3.5 h-3.5" /> {t('landing.eval_ready', 'Final Year B.Tech Evaluation Ready')}
              </div>
              <h4 className="text-xl font-extrabold text-slate-900 mt-1">{t('landing.explore_tech', 'Explore Technical Architecture & AI Sandbox')}</h4>
              <p className="text-xs text-slate-600">{t('landing.review_desc', 'Review our differential spoilage kinetics (`λ`), edge CV pipeline, and full HTML project blueprints.')}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectRole('SANDBOX')}
                className="bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md flex items-center gap-2 transition-transform transform hover:scale-105"
              >
                <Cpu className="w-4 h-4" />
                {t('landing.launch_sandbox', 'Launch AI Spoilage Sandbox')}
              </button>
              <a
                href="/AgriConnect_Product_Blueprint.html"
                target="_blank"
                rel="noreferrer"
                className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-xs px-5 py-3 rounded-xl shadow-sm flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-green-600" />
                {t('landing.blueprint_html', 'Product Blueprint HTML')}
              </a>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
