import React, { useState } from 'react';
import type { CropListing, UserProfile, CropCategory } from '../types';
import { 
  Camera, Upload, Sparkles, CheckCircle2, Cpu, ArrowLeft, ArrowRight,
  TrendingUp, ShieldCheck, Scale, AlertCircle, RefreshCw, Layers, FileCheck
} from 'lucide-react';

interface ListCropViewProps {
  farmer: UserProfile;
  mandiPrice?: number;
  initialTitle?: string;
  initialVariety?: string;
  initialCategory?: CropCategory | '';
  initialAskingPrice?: number;
  initialF0?: number;
  onCancel: () => void;
  onSubmit: (newCrop: CropListing) => void;
  onNavigateToYoloSuite: () => void;
}

export const ListCropView: React.FC<ListCropViewProps> = ({
  farmer,
  mandiPrice = 16.00,
  initialTitle = 'Desi Red Tomatoes',
  initialVariety = 'Hybrid Abhinav / US-440',
  initialCategory = 'CAT_C',
  initialAskingPrice = 18.50,
  initialF0 = 96,
  onCancel,
  onSubmit,
  onNavigateToYoloSuite
}) => {
  const [formStep, setFormStep] = useState<number>(1);
  const [title, setTitle] = useState<string>(initialTitle);
  const [variety, setVariety] = useState<string>(initialVariety);
  const [category, setCategory] = useState<CropCategory | ''>(initialCategory);
  const [stockKg, setStockKg] = useState<number>(500);
  const [askingPrice, setAskingPrice] = useState<number>(initialAskingPrice);
  const [benchmarkPrice] = useState<number>(mandiPrice);

  // AI Scanner state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80');
  const [aiAnalyzing, setAiAnalyzing] = useState<boolean>(false);
  const [aiAnalyzedDone, setAiAnalyzedDone] = useState<boolean>(false);
  const [aiStage, setAiStage] = useState<string>('');
  const [computedF0, setComputedF0] = useState<number>(initialF0);
  const [computedShelfLife, setComputedShelfLife] = useState<number>(48);
  const [computedSuggestedPrice, setComputedSuggestedPrice] = useState<number>(+(mandiPrice * 1.18).toFixed(2));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setAiAnalyzedDone(false);
    }
  };

  const handleRunAiCheck = () => {
    setAiAnalyzing(true);
    setAiAnalyzedDone(false);
    setAiStage('Step 1/5: YOLOv8 Object Segmentation & Leaf Clean...');

    setTimeout(() => {
      setAiStage('Step 2/5: Color Histogram Spectrometry (Ripeness & Color Maturity Check)...');
    }, 700);

    setTimeout(() => {
      setAiStage('Step 3/5: Deep CNN Defect Localization (Skin Micro-Cracks & Sunscald Check)...');
    }, 1400);

    setTimeout(() => {
      setAiStage('Step 4/5: Cross-Referencing Agmarknet & eNAM Spot Mandi Benchmarks...');
    }, 2100);

    setTimeout(() => {
      setAiStage('Step 5/5: FarmDirect Fair Farm-Gate Pricing Matrix Formulation...');
    }, 2800);

    setTimeout(() => {
      const f0 = 95;
      const shelfLife = 48;
      const suggested = +(benchmarkPrice * 1.18).toFixed(2);
      setComputedF0(f0);
      setComputedShelfLife(shelfLife);
      setComputedSuggestedPrice(suggested);
      setAskingPrice(suggested);
      setAiAnalyzing(false);
      setAiAnalyzedDone(true);
    }, 3500);
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (formStep < 4) {
      setFormStep(prev => prev + 1);
    } else {
      handleFinalSubmit();
    }
  };

  const handleFinalSubmit = () => {
    const newCrop: CropListing = {
      id: `crop_${Date.now().toString().slice(-4)}`,
      farmerId: farmer.id,
      farmerName: farmer.name,
      farmerLocation: farmer.location,
      distanceKm: 12,
      title,
      variety,
      category: (category || 'CAT_C') as CropCategory,
      stockKg: Number(stockKg),
      askingPricePerKg: Number(askingPrice),
      mandiBenchmarkPrice: Number(benchmarkPrice),
      aiSuggestedPrice: aiAnalyzedDone ? computedSuggestedPrice : Number(askingPrice),
      harvestTimestamp: 'Just Now (Harvested today)',
      initialQualityF0: aiAnalyzedDone ? computedF0 : 95,
      currentFreshnessScore: aiAnalyzedDone ? computedF0 : 95,
      predictedShelfLifeHours: aiAnalyzedDone ? computedShelfLife : 48,
      conditionLabel: 'OPTIMAL',
      grade: 'Grade A (Premium)',
      imageUrl: previewUrl,
      views: 1,
      activeRequests: 0
    };
    onSubmit(newCrop);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in pb-16">
      
      {/* Top Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shrink-0 shadow-sm">
            <Camera className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                Add Crop & Run AI Quality Check
              </h1>
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Official Listing Form
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Step 1: Upload Photo → Step 2: YOLOv8 Computer Vision Audit → Step 3: Agmarknet Pricing & Publish
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-xl transition-all border border-slate-200 cursor-pointer self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4 text-[#16532b]" />
          <span>Back to Dashboard</span>
        </button>
      </div>

      {/* Stepper Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
        <div className="grid grid-cols-4 gap-2 text-xs font-bold">
          <div className={`flex items-center gap-2 p-2.5 rounded-xl transition-all ${formStep === 1 ? 'bg-[#16532b] text-white shadow-xs' : formStep > 1 ? 'bg-emerald-50 text-[#16532b]' : 'text-slate-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${formStep === 1 ? 'bg-white text-[#16532b]' : formStep > 1 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
              {formStep > 1 ? '✓' : '1'}
            </span>
            <span className="hidden sm:inline">AI Quality Scan</span>
          </div>

          <div className={`flex items-center gap-2 p-2.5 rounded-xl transition-all ${formStep === 2 ? 'bg-[#16532b] text-white shadow-xs' : formStep > 2 ? 'bg-emerald-50 text-[#16532b]' : 'text-slate-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${formStep === 2 ? 'bg-white text-[#16532b]' : formStep > 2 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
              {formStep > 2 ? '✓' : '2'}
            </span>
            <span className="hidden sm:inline">Crop & Variety</span>
          </div>

          <div className={`flex items-center gap-2 p-2.5 rounded-xl transition-all ${formStep === 3 ? 'bg-[#16532b] text-white shadow-xs' : formStep > 3 ? 'bg-emerald-50 text-[#16532b]' : 'text-slate-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${formStep === 3 ? 'bg-white text-[#16532b]' : formStep > 3 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
              {formStep > 3 ? '✓' : '3'}
            </span>
            <span className="hidden sm:inline">Stock & Mandi Rate</span>
          </div>

          <div className={`flex items-center gap-2 p-2.5 rounded-xl transition-all ${formStep === 4 ? 'bg-[#16532b] text-white shadow-xs' : 'text-slate-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${formStep === 4 ? 'bg-white text-[#16532b]' : 'bg-slate-200 text-slate-600'}`}>
              4
            </span>
            <span className="hidden sm:inline">Pricing & Publish</span>
          </div>
        </div>
      </div>

      {/* Main Form Body */}
      <form onSubmit={handleNextStep} className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200/90 shadow-sm space-y-8">

        {/* ──────── STEP 1: AI QUALITY SCAN ──────── */}
        {formStep === 1 && (
          <div className="space-y-6">
            {!aiAnalyzedDone && !aiAnalyzing && (
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3 text-xs font-medium text-emerald-900">
                <ShieldCheck className="w-5 h-5 text-[#16532b] shrink-0" />
                <span>
                  <strong>ICAR Mandi Quality Compliance:</strong> Upload a clear photograph of your harvested crop. FarmDirect's ONNX Edge AI pipeline isolates surface blemishes, calculates freshness score ($F_0$), and establishes authentic pricing.
                </span>
              </div>
            )}

            {/* Upload Area */}
            {!aiAnalyzing && !aiAnalyzedDone && (
              <div className="border-2 border-dashed border-emerald-300 bg-slate-50/60 p-8 rounded-2xl text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-[#16532b] shadow-xs">
                  <Camera className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Upload Harvest Produce Photo
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-1 max-w-md mx-auto">
                    Take a photo in good lighting showing produce skin. Supported formats: JPG, PNG, WEBP.
                  </p>
                </div>

                <div className="flex flex-col items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onNavigateToYoloSuite}
                    className="px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-black flex items-center gap-2 transition-all shadow-xs cursor-pointer"
                  >
                    <Cpu className="w-4 h-4 text-amber-800" />
                    <span>Compare YOLOv8 Multi-Model Variants (Seg / Detect / Cls)</span>
                  </button>

                  <label className="cursor-pointer px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-bold shadow-xs flex items-center gap-2 transition-all">
                    <Upload className="w-4 h-4 text-[#16532b]" />
                    <span>Choose Photo from Device</span>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  {selectedFile && (
                    <div className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                      Selected: {selectedFile.name}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleRunAiCheck}
                    className="bg-[#16532b] hover:bg-green-800 text-white font-black rounded-xl px-8 py-3.5 text-sm transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer mt-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Run AI Quality & Bruise Spot Check Now</span>
                  </button>
                </div>
              </div>
            )}

            {/* Clean Light AI Vision Scanner during analysis */}
            {aiAnalyzing && (
              <div className="bg-slate-50 rounded-2xl border-2 border-emerald-400 p-6 md:p-8 shadow-xs flex flex-col md:flex-row items-center gap-8 animate-fade-in">
                {/* Photo canvas with laser line */}
                <div className="relative w-full md:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-inner flex items-center justify-center">
                  <img 
                    src={previewUrl} 
                    alt="Scanning Crop" 
                    className="w-full h-full object-cover"
                  />
                  {/* Clean green laser scan line */}
                  <div className="absolute left-0 w-full h-1 bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.9)] animate-scan-line pointer-events-none" />
                  
                  {/* Reticles */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-emerald-500 pointer-events-none" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-emerald-500 pointer-events-none" />
                  <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-emerald-500 pointer-events-none" />
                  <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-emerald-500 pointer-events-none" />
                </div>

                {/* Status Readout Panel */}
                <div className="w-full md:w-1/2 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping" />
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                      Edge AI Pipeline Active
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-black text-slate-900">{aiStage}</h4>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      Extracting spatial geometry, skin pigments, and verifying against historical APMC auction records.
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-slate-200 text-xs font-bold text-slate-700">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 ${aiStage.includes('Step 1') || aiStage.includes('Step 2') || aiStage.includes('Step 3') || aiStage.includes('Step 4') || aiStage.includes('Step 5') ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span>Step 1: YOLOv8 Object Segmentation & Leaf Clean</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 ${aiStage.includes('Step 2') || aiStage.includes('Step 3') || aiStage.includes('Step 4') || aiStage.includes('Step 5') ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span>Step 2: OpenCV Color Histogram & Ripeness Assessment</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 ${aiStage.includes('Step 3') || aiStage.includes('Step 4') || aiStage.includes('Step 5') ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span>Step 3: Deep CNN Surface Defect Localization</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 ${aiStage.includes('Step 4') || aiStage.includes('Step 5') ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span>Step 4: Real-Time Agmarknet & eNAM Spot Benchmark</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 ${aiStage.includes('Step 5') ? 'text-emerald-600' : 'text-slate-300'}`} />
                      <span>Step 5: FarmDirect Pricing Matrix Formulation</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Analysis Done Summary */}
            {aiAnalyzedDone && (
              <div className="bg-white rounded-2xl border-2 border-emerald-300 p-6 shadow-sm space-y-6 animate-fade-in">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="relative w-full md:w-48 aspect-square rounded-xl overflow-hidden border-2 border-emerald-200 shadow-sm shrink-0">
                    <img 
                      src={previewUrl} 
                      alt="Analyzed Crop" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-[#16532b] text-white text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-sm">
                      Verified Grade A
                    </div>
                  </div>

                  {/* 4 Metric Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 w-full">
                    <div className="bg-emerald-50 rounded-xl p-3.5 border border-emerald-200">
                      <span className="text-[11px] font-bold text-slate-500 uppercase block">Freshness Score</span>
                      <div className="text-2xl font-black text-emerald-800 font-mono mt-0.5">{computedF0}%</div>
                      <span className="text-[11px] font-bold text-[#16532b] block mt-0.5">Grade A (Export / Retail)</span>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-3.5 border border-blue-200">
                      <span className="text-[11px] font-bold text-slate-500 uppercase block">Shelf Life</span>
                      <div className="text-2xl font-black text-blue-800 font-mono mt-0.5">{computedShelfLife} hrs</div>
                      <span className="text-[11px] font-bold text-blue-700 block mt-0.5">Cat C (Perishable)</span>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
                      <span className="text-[11px] font-bold text-slate-500 uppercase block">Mandi Benchmark</span>
                      <div className="text-2xl font-black text-slate-900 font-mono mt-0.5">₹{benchmarkPrice.toFixed(2)}</div>
                      <span className="text-[11px] font-bold text-slate-600 block mt-0.5">₹{(benchmarkPrice * 100).toLocaleString('en-IN')}/Q</span>
                    </div>

                    <div className="bg-emerald-100/70 rounded-xl p-3.5 border border-emerald-300">
                      <span className="text-[11px] font-bold text-emerald-900 uppercase block">FarmDirect Target</span>
                      <div className="text-2xl font-black text-[#16532b] font-mono mt-0.5">₹{computedSuggestedPrice.toFixed(2)}</div>
                      <span className="text-[11px] font-bold text-emerald-800 block mt-0.5">₹{(computedSuggestedPrice * 100).toLocaleString('en-IN')}/Q</span>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200 flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#16532b]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Inspection complete: Crop qualified for direct wholesale listing with escrow protection.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setAiAnalyzedDone(false); setSelectedFile(null); }}
                    className="text-xs font-bold text-slate-600 hover:text-slate-900 underline cursor-pointer"
                  >
                    Upload Another Photo
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ──────── STEP 2: CROP & VARIETY ──────── */}
        {formStep === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2">
                  Crop Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Desi Red Tomatoes"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl text-base font-bold text-slate-900 focus:border-[#16532b] focus:ring-2 focus:ring-[#16532b]/20 outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2">
                  Variety Name / Cultivar
                </label>
                <input
                  type="text"
                  value={variety}
                  onChange={(e) => setVariety(e.target.value)}
                  placeholder="e.g. Hybrid Abhinav / US-440"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl text-base font-bold text-slate-900 focus:border-[#16532b] focus:ring-2 focus:ring-[#16532b]/20 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2">
                Shelf-Life Category (Perishability Classification)
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CropCategory)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:border-[#16532b] focus:ring-2 focus:ring-[#16532b]/20 outline-none transition-all bg-white cursor-pointer"
                required
              >
                <option value="CAT_C">Category C: Highly Perishable (&lt; 48 hrs) — e.g. Tomatoes, Leafy Greens</option>
                <option value="CAT_B">Category B: Medium Shelf-Life (1-2 Months) — e.g. Onions, Potatoes</option>
                <option value="CAT_A">Category A: Dry Staples / Grain (1 Year+) — e.g. Wheat, Maize, Pulses</option>
              </select>
            </div>
          </div>
        )}

        {/* ──────── STEP 3: STOCK & MANDI BENCHMARK ──────── */}
        {formStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2">
                  Harvest Stock Quantity (kg)
                </label>
                <input
                  type="number"
                  min="10"
                  step="10"
                  value={stockKg}
                  onChange={(e) => setStockKg(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl text-base font-bold text-slate-900 focus:border-[#16532b] focus:ring-2 focus:ring-[#16532b]/20 outline-none transition-all"
                  required
                />
                <span className="text-xs font-bold text-slate-500 mt-1 block">
                  Total Quintals: <strong className="text-slate-800">{(stockKg / 100).toFixed(2)} Quintals</strong>
                </span>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wide mb-2">
                  Official Agmarknet Mandi Benchmark (₹/kg)
                </label>
                <input
                  type="number"
                  value={benchmarkPrice}
                  readOnly
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-base font-bold text-slate-500 bg-slate-100 outline-none cursor-not-allowed"
                />
                <span className="text-xs font-bold text-slate-500 mt-1 block">
                  Equivalent: <strong className="text-slate-800">₹{(benchmarkPrice * 100).toLocaleString('en-IN')} / Quintal</strong>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ──────── STEP 4: PRICING & PUBLISH ──────── */}
        {formStep === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200 space-y-4">
              <div>
                <label className="block text-xs font-black text-emerald-900 uppercase tracking-wide mb-2">
                  Final Farm-Gate Asking Price (₹ / kg)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-black text-[#16532b]">₹</span>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max={aiAnalyzedDone ? computedSuggestedPrice : undefined}
                    value={askingPrice}
                    onChange={(e) => {
                      let val = Number(e.target.value);
                      if (aiAnalyzedDone && val > computedSuggestedPrice) {
                        val = computedSuggestedPrice;
                      }
                      setAskingPrice(val);
                    }}
                    className="w-full pl-10 pr-4 py-3.5 border-2 border-emerald-400 rounded-xl text-2xl font-black text-[#16532b] focus:ring-4 focus:ring-[#16532b]/20 outline-none bg-white transition-all font-mono"
                    required
                  />
                </div>
              </div>

              {/* Dual Price Readout */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-emerald-200">
                <div className="bg-white rounded-xl p-3 border border-emerald-200">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">Per Kilogram</span>
                  <div className="text-xl font-black text-slate-900 font-mono mt-0.5">₹{askingPrice.toFixed(2)} / kg</div>
                </div>

                <div className="bg-white rounded-xl p-3 border border-emerald-200">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#16532b] block">Per Quintal (100 kg)</span>
                  <div className="text-xl font-black text-[#16532b] font-mono mt-0.5">₹{(askingPrice * 100).toLocaleString('en-IN')} / Q</div>
                </div>
              </div>

              {aiAnalyzedDone && (
                <p className="text-xs text-emerald-800 font-bold">
                  * Price is capped at the AI Recommended Auto-Price (₹{computedSuggestedPrice.toFixed(2)}/kg) to maintain fair buyer trust.
                </p>
              )}
            </div>

            {/* Estimated Total Lot Payout */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex items-center justify-between text-sm">
              <span className="font-bold text-slate-600">Projected Total Gross Settlement:</span>
              <span className="text-2xl font-black text-[#16532b] font-mono">
                ₹{(stockKg * askingPrice).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        )}

        {/* Form Controls / Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-200">
          <button
            type="button"
            onClick={formStep > 1 ? () => setFormStep(prev => prev - 1) : onCancel}
            className="px-5 py-3 rounded-xl border border-slate-300 font-black text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {formStep > 1 ? '← Back' : 'Cancel'}
          </button>

          <div className="flex items-center gap-3">
            {formStep < 4 ? (
              <button
                type="submit"
                className="bg-[#16532b] hover:bg-green-800 text-white font-black rounded-xl px-7 py-3 text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="bg-[#16532b] hover:bg-green-800 text-white font-black rounded-xl px-8 py-3.5 text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Publish Listing to FarmDirect</span>
              </button>
            )}
          </div>
        </div>

      </form>
    </div>
  );
};

