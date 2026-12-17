import React, { useEffect, useState } from 'react';
import {
  Cpu, Layers, Sparkles, CheckCircle2, AlertTriangle,
  RefreshCw, ArrowRight, Sliders, Activity, Upload,
  Database, Clock, ShieldCheck, AlertCircle
} from 'lucide-react';
import { REAL_GRADING_SAMPLES, type RealGradingSample } from '../data/realDataset';
import { useAppText } from '../locales/useAppText';
import { api } from '../api';

interface Yolov8SuiteViewProps {
  onApplyGrade?: (sample: RealGradingSample) => void;
}

interface DetectionBox {
  label: string;
  confidence: number;
  severity?: string;
  area_pct?: number;
  box: { x: number; y: number; w: number; h: number };
}

interface LivePrediction {
  model_variant: string;
  f0_score: number;
  grade: string;
  defects_detected: string[];
  defect_count: number;
  mask_area_ratio: number;
  color_ripeness_score: number;
  suggested_price: number;
  latency_ms: number;
  inferred_crop?: string;
  category?: 'CAT_A' | 'CAT_B' | 'CAT_C';
  defect_area_pct?: number;
  mask_bbox?: { x: number; y: number; w: number; h: number };
  color_breakdown?: {
    red_lycopene_pct: number;
    green_chlorophyll_pct: number;
    amber_ripening_pct: number;
    violet_cured_pct: number;
  };
  detection_boxes?: DetectionBox[];
  predicted_shelf_life_hours?: number;
  live_india_benchmark?: {
    commodity: string;
    india_median_price_kg: number;
    india_avg_price_kg: number;
    mandis_sampled: number;
    states_sampled: number;
    arrival_date: string;
  } | null;
  image_dimensions?: string;
  inspection_id?: number | null;
}

interface CompareResult {
  inspection_id?: number | null;
  inferred_crop: string;
  detect: LivePrediction;
  seg: LivePrediction;
  cls: LivePrediction;
}

interface SavedInspection {
  id: number;
  source_name: string;
  inferred_crop: string;
  category: string;
  f0_score: number;
  grade: string;
  defect_count: number;
  color_ripeness_score: number;
  suggested_price: number;
  predicted_shelf_life_hours: number;
  created_at: string | null;
}

export const Yolov8SuiteView: React.FC<Yolov8SuiteViewProps> = ({ onApplyGrade }) => {
  const { L } = useAppText();

  const [activeModel, setActiveModel] = useState<'SEG' | 'DETECT' | 'CLS'>('DETECT');
  const [selectedSample, setSelectedSample] = useState<RealGradingSample>(REAL_GRADING_SAMPLES[0]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [customPreviewUrl, setCustomPreviewUrl] = useState<string | null>(null);
  const [cropHint, setCropHint] = useState<string>('auto');
  const [confidenceThreshold, setConfidenceThreshold] = useState<number>(0.70);

  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isComparing, setIsComparing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<LivePrediction | null>(null);
  const [comparison, setComparison] = useState<CompareResult | null>(null);
  const [history, setHistory] = useState<SavedInspection[]>([]);

  const loadHistory = async () => {
    try {
      const rows = await api.getRecentInspections(5);
      setHistory(Array.isArray(rows) ? rows : []);
    } catch {
      // Keep current history if backend is restarting
    }
  };

  const runLiveInspection = async (opts?: {
    file?: File | null;
    imageUrl?: string;
    variant?: 'SEG' | 'DETECT' | 'CLS';
    threshold?: number;
    hint?: string;
    sourceLabel?: string;
  }) => {
    const fileToUse = opts && 'file' in opts ? opts.file : uploadedFile;
    const urlToUse = fileToUse ? undefined : (opts?.imageUrl ?? selectedSample.imageUrl);
    const variant = opts?.variant ?? activeModel;
    const threshold = opts?.threshold ?? confidenceThreshold;
    const hint = opts?.hint ?? cropHint;
    const label = opts?.sourceLabel ?? (fileToUse ? fileToUse.name : selectedSample.title);

    setIsProcessing(true);
    setErrorMsg(null);
    try {
      const res: LivePrediction = await api.gradeCropV2({
        file: fileToUse,
        imageUrl: urlToUse,
        modelVariant: variant.toLowerCase(),
        cropName: hint,
        confidenceThreshold: threshold,
        sourceLabel: label,
      });
      setPrediction(res);
      loadHistory();
    } catch (err: any) {
      setErrorMsg(err?.response?.data?.detail || 'Could not complete live quality prediction. Please try another crop photo.');
    } finally {
      setIsProcessing(false);
    }
  };

  const runFullComparison = async (opts?: {
    file?: File | null;
    imageUrl?: string;
    threshold?: number;
    hint?: string;
    sourceLabel?: string;
  }) => {
    const fileToUse = opts && 'file' in opts ? opts.file : uploadedFile;
    const urlToUse = fileToUse ? undefined : (opts?.imageUrl ?? selectedSample.imageUrl);
    const threshold = opts?.threshold ?? confidenceThreshold;
    const hint = opts?.hint ?? cropHint;
    const label = opts?.sourceLabel ?? (fileToUse ? fileToUse.name : selectedSample.title);

    setIsComparing(true);
    setErrorMsg(null);
    try {
      const res: CompareResult = await api.compareInspectionModes({
        file: fileToUse,
        imageUrl: urlToUse,
        cropName: hint,
        confidenceThreshold: threshold,
        sourceLabel: label,
      });
      setComparison(res);
      setPrediction(activeModel === 'SEG' ? res.seg : activeModel === 'CLS' ? res.cls : res.detect);
      loadHistory();
    } catch (err: any) {
      setErrorMsg(err?.response?.data?.detail || 'Comparison failed. Please check backend connection.');
    } finally {
      setIsComparing(false);
    }
  };

  useEffect(() => {
    runFullComparison({
      file: null,
      imageUrl: REAL_GRADING_SAMPLES[0].imageUrl,
      threshold: 0.70,
      hint: 'auto',
      sourceLabel: REAL_GRADING_SAMPLES[0].title,
    });
    loadHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectSample = (sample: RealGradingSample) => {
    setUploadedFile(null);
    setCustomPreviewUrl(null);
    setSelectedSample(sample);
    setCropHint('auto');
    runFullComparison({
      file: null,
      imageUrl: sample.imageUrl,
      threshold: confidenceThreshold,
      hint: 'auto',
      sourceLabel: sample.title,
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objUrl = URL.createObjectURL(file);
    setUploadedFile(file);
    setCustomPreviewUrl(objUrl);
    runFullComparison({
      file,
      threshold: confidenceThreshold,
      hint: cropHint,
      sourceLabel: file.name,
    });
  };

  const handleSwitchMode = (mode: 'DETECT' | 'SEG' | 'CLS') => {
    setActiveModel(mode);
    if (comparison) {
      setPrediction(mode === 'SEG' ? comparison.seg : mode === 'CLS' ? comparison.cls : comparison.detect);
    } else {
      runLiveInspection({ variant: mode });
    }
  };

  const getModelDetails = () => {
    switch (activeModel) {
      case 'SEG':
        return {
          title: 'Batch Isolation & Separation Scan',
          tag: 'Background & Crate Filtering',
          engine: 'AgriVision Segmentation Engine',
          standard: `${Math.round((prediction?.mask_area_ratio ?? 0.84) * 100)}% Produce Coverage`,
          purpose: 'Separates produce foreground from crates, leaves, and field soil to measure true batch fill and clean contours.',
        };
      case 'DETECT':
        return {
          title: 'Surface Blemish & Bruise Inspection',
          tag: 'Defect & Skin Quality Check',
          engine: 'AgriVision Surface Scanner',
          standard: `${prediction?.defect_count ?? 0} Surface Issues Flagged`,
          purpose: 'Locates dark bruising, sunscald spots, and skin micro-cracks above your selected sensitivity threshold.',
        };
      case 'CLS':
        return {
          title: 'Ripeness & Color Purity Grading',
          tag: 'Natural Color Maturity Check',
          engine: 'AgriVision Color Analyzer',
          standard: `${prediction?.color_ripeness_score ?? selectedSample.colorRipenessScore}% Maturity Score`,
          purpose: 'Evaluates natural color spectrum uniformity and ripeness stage to calculate fair Grade A/B wholesale pricing.',
        };
    }
  };

  const modelInfo = getModelDetails();
  const activeImageUrl = customPreviewUrl || selectedSample.imageUrl;
  const activeBoxes = prediction?.detection_boxes ?? selectedSample.yoloDetectionBoxes;
  const activeScore = prediction?.f0_score ?? selectedSample.expectedF0;
  const activeGrade = prediction?.grade ?? selectedSample.expectedGrade;
  const activeDefects = prediction?.defect_count ?? selectedSample.defectCount;
  const activeFindings = prediction?.defects_detected ?? selectedSample.defectsDetected;
  const activePrice = prediction?.suggested_price ?? selectedSample.suggestedPrice;
  const activeRipeness = prediction?.color_ripeness_score ?? selectedSample.colorRipenessScore;
  const activeShelfLife = prediction?.predicted_shelf_life_hours ?? 48;
  const activeCropLabel = (prediction?.inferred_crop || selectedSample.cropName).toUpperCase();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shrink-0 shadow-sm">
            <Cpu className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{L('AI Produce Quality Scanner')}</h2>
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                {L('Live Pixel Prediction')}
              </span>
              {prediction?.inspection_id && (
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1">
                  <Database className="w-3 h-3" />
                  Saved #{prediction.inspection_id}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-500 font-medium mt-1">
              {L('Upload a harvest photo or choose a field sample to run real surface, contour, and ripeness predictions across all 3 modes')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <label className="px-4 py-2.5 rounded-xl bg-[#16532b] hover:bg-green-800 text-white text-xs font-black flex items-center gap-2 shadow-sm cursor-pointer transition-all">
            <Upload className="w-4 h-4" />
            <span>{L('Upload Real Crop Photo')}</span>
            <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          </label>
          <button
            type="button"
            onClick={() => runFullComparison()}
            disabled={isComparing || isProcessing}
            className="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-black flex items-center gap-2 cursor-pointer transition-all disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${isComparing ? 'animate-spin' : ''}`} />
            <span>{L('Compare All 3 Modes')}</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Model Tabs + Crop Selector Bar */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
          {[
            { id: 'DETECT', label: L('1. Surface Defect Inspection') },
            { id: 'SEG', label: L('2. Batch Contour Separation') },
            { id: 'CLS', label: L('3. Ripeness & Color Grade') },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleSwitchMode(tab.id as 'DETECT' | 'SEG' | 'CLS')}
              className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all border whitespace-nowrap cursor-pointer ${
                activeModel === tab.id
                  ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-slate-500">{L('Crop Type')}:</span>
          <select
            value={cropHint}
            onChange={(e) => {
              const hint = e.target.value;
              setCropHint(hint);
              runFullComparison({ hint });
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-800 outline-none focus:border-[#16532b] cursor-pointer"
          >
            <option value="auto">{L('Auto Detect from Image')}</option>
            <option value="tomato">Tomatoes</option>
            <option value="onion">Red Onions</option>
            <option value="spinach">Leafy Greens / Spinach</option>
            <option value="mango">Mango</option>
            <option value="potato">Potato</option>
          </select>
        </div>
      </div>

      {/* Field Sample Quick Select Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#16532b]" />
          <span className="text-xs font-black text-slate-800 uppercase tracking-wide">
            {uploadedFile ? `${L('Analyzing Upload')}: ${uploadedFile.name}` : L('Or Test Live Field Sample:')}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {REAL_GRADING_SAMPLES.map((sample) => (
            <button
              key={sample.id}
              onClick={() => handleSelectSample(sample)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                !uploadedFile && selectedSample.id === sample.id
                  ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm font-black'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {sample.title.split('(')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Left Canvas (5 cols), Right Live Predictions (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Vision Canvas (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 border-2 border-slate-200 shadow-sm aspect-square flex items-center justify-center">
              <img
                src={activeImageUrl}
                alt={uploadedFile?.name || selectedSample.title}
                className="w-full h-full object-cover"
              />

              {/* Real Segmentation Foreground Bounding Overlay */}
              {activeModel === 'SEG' && (
                <div
                  style={{
                    position: 'absolute',
                    left: `${prediction?.mask_bbox?.x ?? 10}%`,
                    top: `${prediction?.mask_bbox?.y ?? 10}%`,
                    width: `${prediction?.mask_bbox?.w ?? 80}%`,
                    height: `${prediction?.mask_bbox?.h ?? 80}%`,
                  }}
                  className="rounded-3xl border-4 border-emerald-400 bg-emerald-500/20 backdrop-blur-[0.5px] flex items-center justify-center pointer-events-none transition-all duration-300"
                >
                  <span className="bg-white/95 text-emerald-900 text-xs font-black px-3 py-1.5 rounded-full border border-emerald-300 shadow">
                    Produce Mask: {Math.round((prediction?.mask_area_ratio ?? 0.84) * 100)}% Frame
                  </span>
                </div>
              )}

              {/* Real Defect / Healthy Bounding Boxes */}
              {activeModel === 'DETECT' && (
                <>
                  {activeBoxes.map((box, idx) => {
                    const isDefect = (box as DetectionBox).severity && (box as DetectionBox).severity !== 'healthy'
                      || box.label.toLowerCase().includes('bruise')
                      || box.label.toLowerCase().includes('sunscald')
                      || box.label.toLowerCase().includes('crack');
                    return (
                      <div
                        key={idx}
                        style={{
                          position: 'absolute',
                          left: `${box.box.x}%`,
                          top: `${box.box.y}%`,
                          width: `${box.box.w}%`,
                          height: `${box.box.h}%`,
                        }}
                        className={`border-2 rounded-lg pointer-events-none transition-all ${
                          isDefect ? 'border-rose-500 bg-rose-500/20' : 'border-emerald-500 bg-emerald-500/15'
                        }`}
                      >
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.5 rounded shadow absolute -top-5 left-0 whitespace-nowrap ${
                            isDefect ? 'bg-rose-600 text-white' : 'bg-[#16532b] text-white'
                          }`}
                        >
                          {box.label} ({(box.confidence * 100).toFixed(0)}%)
                        </span>
                      </div>
                    );
                  })}
                </>
              )}

              {/* Real Color Ripeness Overlay */}
              {activeModel === 'CLS' && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-emerald-950/20 flex flex-col justify-between p-4 pointer-events-none">
                  <span className="bg-white/95 text-emerald-900 text-xs font-black px-3 py-1.5 rounded-xl border border-emerald-200 self-start shadow">
                    {L('Natural Ripeness')}: {activeRipeness}%
                  </span>
                  <span className="bg-white/95 text-slate-900 text-xs font-black px-3 py-1.5 rounded-xl border border-slate-200 self-center shadow">
                    {L('Quality Score')}: {activeScore}% • {activeCropLabel}
                  </span>
                </div>
              )}

              {(isProcessing || isComparing) && (
                <div className="absolute inset-0 bg-white/75 backdrop-blur-xs flex flex-col items-center justify-center gap-2">
                  <div className="w-8 h-8 border-3 border-[#16532b] border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs font-black text-[#16532b]">{L('Analyzing Crop Pixels...')}</span>
                </div>
              )}
            </div>

            {/* Real Sensitivity Slider */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#16532b]" />
                  {L('Inspection Sensitivity')}
                </span>
                <span className="font-mono font-black text-[#16532b]">{(confidenceThreshold * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.50"
                max="0.95"
                step="0.05"
                value={confidenceThreshold}
                onChange={(e) => setConfidenceThreshold(parseFloat(e.target.value))}
                onMouseUp={() => runFullComparison({ threshold: confidenceThreshold })}
                onTouchEnd={() => runFullComparison({ threshold: confidenceThreshold })}
                className="w-full accent-[#16532b] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-medium text-slate-400">
                <span>50% ({L('Strict Spot Check')})</span>
                <span>95% ({L('Major Defects Only')})</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Live Output Cards (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Active Mode Summary Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
              <div>
                <span className="text-[11px] font-black uppercase text-emerald-700 tracking-wider block font-mono">
                  {L('Active Inspection Mode')} • {activeCropLabel}
                </span>
                <h4 className="text-xl font-black text-slate-900 mt-0.5">{modelInfo.title}</h4>
              </div>
              <span className="text-xs font-mono font-bold text-[#16532b] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" />
                {prediction ? `${prediction.latency_ms} ms` : 'Live'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">{L('Inspection Engine')}</span>
                <span className="font-black text-slate-900 mt-0.5 block">{modelInfo.engine}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">{L('Live Output')}</span>
                <span className="font-black text-emerald-700 mt-0.5 block">{modelInfo.standard}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">{L('Safe Shelf Life')}</span>
                <span className="font-black text-blue-700 mt-0.5 block">{activeShelfLife}h Window</span>
              </div>
            </div>

            {/* Real Color Spectrum Bars */}
            {prediction?.color_breakdown && (
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                  {L('Measured Crop Color Spectrum')} ({prediction.image_dimensions})
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-[10px] text-slate-400 block">Red / Ripe</span>
                    <span className="font-black text-rose-600">{prediction.color_breakdown.red_lycopene_pct}%</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-[10px] text-slate-400 block">Green / Unripe</span>
                    <span className="font-black text-emerald-600">{prediction.color_breakdown.green_chlorophyll_pct}%</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-[10px] text-slate-400 block">Amber / Turning</span>
                    <span className="font-black text-amber-600">{prediction.color_breakdown.amber_ripening_pct}%</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-slate-200">
                    <span className="text-[10px] text-slate-400 block">Violet / Cured</span>
                    <span className="font-black text-purple-600">{prediction.color_breakdown.violet_cured_pct}%</span>
                  </div>
                </div>
              </div>
            )}

            <p className="text-xs text-slate-700 font-medium leading-relaxed bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
              <strong>{L('Purpose')}:</strong> {modelInfo.purpose}
            </p>
          </div>

          {/* Quality Report Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
              <h5 className="text-xs font-black text-slate-900 uppercase tracking-wide">
                {L('Predicted Quality Report')} — {uploadedFile ? uploadedFile.name : selectedSample.title}
              </h5>
              <span
                className={`text-xs font-black px-3 py-1 rounded-lg border ${
                  activeScore >= 80
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : 'bg-amber-100 text-amber-800 border-amber-300'
                }`}
              >
                {activeGrade}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">{L('Quality Score')}</span>
                <span className="text-2xl font-black text-[#16532b] mt-1 block">{activeScore}%</span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">{L('Defects Flagged')}</span>
                <span className={`text-2xl font-black mt-1 block ${activeDefects > 0 ? 'text-amber-600' : 'text-emerald-700'}`}>
                  {activeDefects}
                </span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">{L('Suggested Rate')}</span>
                <span className="text-2xl font-black text-slate-900 mt-1 block">
                  ₹{activePrice.toFixed(2)}<span className="text-xs text-slate-500 font-normal">/kg</span>
                </span>
              </div>
            </div>

            {prediction?.live_india_benchmark && (
              <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-200 flex items-center justify-between flex-wrap gap-2 text-xs">
                <span className="font-bold text-emerald-900">
                  {L('Today All-India Rate')} ({prediction.live_india_benchmark.commodity}):{' '}
                  <strong>₹{prediction.live_india_benchmark.india_median_price_kg}/kg</strong>
                </span>
                <span className="text-[11px] font-bold text-emerald-700">
                  {prediction.live_india_benchmark.mandis_sampled} {L('Live Mandis')} · {prediction.live_india_benchmark.states_sampled} States · {prediction.live_india_benchmark.arrival_date}
                </span>
              </div>
            )}

            {/* Findings Log */}
            <div className="space-y-2 pt-1">
              <span className="text-xs font-black text-slate-700 uppercase tracking-wide block">{L('Inspection Findings Log')}:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeFindings.map((d, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200 font-medium">
                    {activeDefects > 0 && idx < activeDefects ? (
                      <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    )}
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            {onApplyGrade && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    onApplyGrade({
                      ...selectedSample,
                      cropName: prediction?.inferred_crop
                        ? prediction.inferred_crop.charAt(0).toUpperCase() + prediction.inferred_crop.slice(1)
                        : selectedSample.cropName,
                      category: prediction?.category || selectedSample.category,
                      imageUrl: activeImageUrl,
                      expectedF0: activeScore,
                      expectedGrade: activeGrade,
                      defectCount: activeDefects,
                      defectsDetected: activeFindings,
                      colorRipenessScore: activeRipeness,
                      suggestedPrice: activePrice,
                    });
                  }}
                  className="px-6 py-3 rounded-xl bg-[#16532b] hover:bg-green-800 text-white font-black text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{L('Apply This Inspection to Listing Form')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Live 3-Mode Comparison Table */}
      {comparison && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#16532b]" />
              <h3 className="text-base font-black text-slate-900">{L('Side-by-Side Inspection Mode Comparison')}</h3>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              {L('Live Results Computed from Image Pixels')}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 uppercase font-black border-b border-slate-200">
                  <th className="px-4 py-3">{L('Inspection Mode')}</th>
                  <th className="px-4 py-3">{L('Quality Score')}</th>
                  <th className="px-4 py-3">{L('Defects Flagged')}</th>
                  <th className="px-4 py-3">{L('Foreground Coverage')}</th>
                  <th className="px-4 py-3">{L('Color Ripeness')}</th>
                  <th className="px-4 py-3">{L('Suggested Rate')}</th>
                  <th className="px-4 py-3 text-right">{L('Compute Time')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                {[
                  { key: 'DETECT', row: comparison.detect },
                  { key: 'SEG', row: comparison.seg },
                  { key: 'CLS', row: comparison.cls },
                ].map(({ key, row }) => (
                  <tr
                    key={key}
                    onClick={() => handleSwitchMode(key as 'DETECT' | 'SEG' | 'CLS')}
                    className={`cursor-pointer transition-colors ${
                      activeModel === key ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-4 py-3 font-black text-slate-900">{row.model_variant}</td>
                    <td className="px-4 py-3 font-black text-[#16532b]">{row.f0_score}%</td>
                    <td className="px-4 py-3">{row.defect_count}</td>
                    <td className="px-4 py-3">{Math.round(row.mask_area_ratio * 100)}%</td>
                    <td className="px-4 py-3">{row.color_ripeness_score}%</td>
                    <td className="px-4 py-3 font-black">₹{row.suggested_price.toFixed(2)}/kg</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-500">{row.latency_ms} ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Persisted Supabase Inspection History */}
      {history.length > 0 && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-600" />
              <h4 className="text-sm font-black text-slate-900">{L('Recent Quality Inspections (Saved in Database)')}</h4>
            </div>
            <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {history.length} {L('Recent Records')}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {history.map((h) => (
              <div key={h.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div className="flex items-center justify-between font-black text-slate-900">
                  <span className="truncate">{h.inferred_crop.toUpperCase()}</span>
                  <span className="text-[#16532b]">{h.f0_score}%</span>
                </div>
                <p className="text-[11px] text-slate-500 truncate">{h.source_name}</p>
                <div className="flex items-center justify-between text-[11px] font-bold pt-1">
                  <span className="text-slate-600">₹{h.suggested_price.toFixed(2)}/kg</span>
                  <span className="text-slate-400">#{h.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
