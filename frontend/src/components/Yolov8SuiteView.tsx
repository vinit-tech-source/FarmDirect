import React, { useState } from 'react';
import { 
  Cpu, Layers, Sparkles, CheckCircle2, AlertTriangle, 
  Eye, RefreshCw, BarChart2, ShieldCheck, ArrowRight, Sliders,
  Activity, Zap, Check
} from 'lucide-react';
import { REAL_GRADING_SAMPLES, type RealGradingSample } from '../data/realDataset';
import { useTranslation } from 'react-i18next';

interface Yolov8SuiteViewProps {
  onApplyGrade?: (sample: RealGradingSample) => void;
}

export const Yolov8SuiteView: React.FC<Yolov8SuiteViewProps> = ({ onApplyGrade }) => {
  const { t } = useTranslation();

  const [activeModel, setActiveModel] = useState<'SEG' | 'DETECT' | 'CLS'>('DETECT');
  const [selectedSample, setSelectedSample] = useState<RealGradingSample>(REAL_GRADING_SAMPLES[0]);
  const [confidenceThreshold, setConfidenceThreshold] = useState<number>(0.75);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const handleSelectSample = (sample: RealGradingSample) => {
    setSelectedSample(sample);
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
    }, 400);
  };

  const getModelDetails = () => {
    switch (activeModel) {
      case 'SEG':
        return {
          title: 'YOLOv8-Seg (Instance Segmentation Mask)',
          tag: 'Pixel-Level Contour Segmentation',
          weights: 'yolov8n-seg.pt (3.4M Parameters)',
          mAP: '92.4% mAP@0.50(M)',
          latency: '14.2 ms / frame',
          purpose: 'Precise polygon contour segmentation isolating produce from crate occlusion, foliage, and background soil.',
          precisionMetric: 'IoU Score 0.89'
        };
      case 'DETECT':
        return {
          title: 'YOLOv8-Detect (Surface Defect Localization)',
          tag: 'Bounding-Box Defect Regression',
          weights: 'yolov8s-det-agri.pt (11.2M Parameters)',
          mAP: '94.8% mAP@0.50',
          latency: '18.6 ms / frame',
          purpose: 'High-speed localized bounding-box regression detecting skin micro-cracks, sunscald lesions, bruising, and punctures.',
          precisionMetric: 'Recall 96.1%'
        };
      case 'CLS':
        return {
          title: 'YOLOv8-Cls + OpenCV (Color Ripeness & Purity F₀)',
          tag: 'Spectral Color Space Classification',
          weights: 'yolov8m-cls.pt (25.9M Parameters)',
          mAP: '96.2% Top-1 Accuracy',
          latency: '9.8 ms / frame',
          purpose: 'RGB/HSV lycopene and chlorophyll ratio analysis computing Initial Quality Grade F₀ for dynamic pricing.',
          precisionMetric: 'AUC 0.982'
        };
    }
  };

  const modelInfo = getModelDetails();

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
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Multi-Model YOLOv8 Computer Vision Suite</h2>
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Dual-Factor Quality Matrix
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Comparative analysis of specialized YOLOv8 neural architectures for automated produce grading, defect localization, and fair pricing
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
          <Activity className="w-4 h-4 text-[#16532b]" />
          <span>Inference Latency: <strong>{modelInfo.latency}</strong></span>
        </div>
      </div>

      {/* Model Tabs Bar */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2.5 overflow-x-auto no-scrollbar">
        {[
          { id: 'DETECT', label: '1. YOLOv8-Detect (Surface Defect Bounding Boxes)' },
          { id: 'SEG', label: '2. YOLOv8-Seg (Instance Segmentation Mask)' },
          { id: 'CLS', label: '3. YOLOv8-Cls (Ripeness & Purity Grade F₀)' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveModel(tab.id as any)}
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

      {/* Field Sample Quick Select Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#16532b]" />
          <span className="text-xs font-black text-slate-800 uppercase tracking-wide">
            Select Field Test Sample:
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {REAL_GRADING_SAMPLES.map(sample => (
            <button
              key={sample.id}
              onClick={() => handleSelectSample(sample)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                selectedSample.id === sample.id
                  ? 'bg-[#16532b] text-white border-[#16532b] shadow-sm font-black'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {sample.title.split('(')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Left Neural Canvas (5 cols), Right Specs & Grades (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Neural Canvas (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 border-2 border-slate-200 shadow-sm aspect-square flex items-center justify-center group">
              <img
                src={selectedSample.imageUrl}
                alt={selectedSample.title}
                className="w-full h-full object-cover"
              />

              {/* Segmentation Overlay */}
              {activeModel === 'SEG' && (
                <div className="absolute inset-8 rounded-full border-4 border-emerald-400 bg-emerald-500/25 backdrop-blur-[0.5px] flex items-center justify-center">
                  <span className="bg-white text-emerald-800 text-xs font-black px-3 py-1.5 rounded-full border border-emerald-300 shadow">
                    Crop Contour Mask (Area: 84.6% Frame)
                  </span>
                </div>
              )}

              {/* Object Detection Bounding Boxes */}
              {activeModel === 'DETECT' && (
                <>
                  {selectedSample.yoloDetectionBoxes.map((box, idx) => (
                    <div
                      key={idx}
                      style={{
                        position: 'absolute',
                        left: `${box.box.x}%`,
                        top: `${box.box.y}%`,
                        width: `${box.box.w}%`,
                        height: `${box.box.h}%`
                      }}
                      className={`border-2 rounded-lg pointer-events-none ${
                        box.label.includes('Sunscald') || box.label.includes('crack')
                          ? 'border-rose-500 bg-rose-500/20'
                          : 'border-emerald-500 bg-emerald-500/20'
                      }`}
                    >
                      <span className={`text-[10px] font-black px-1.5 py-0.5 rounded shadow absolute -top-5 left-0 whitespace-nowrap ${
                        box.label.includes('Sunscald') || box.label.includes('crack')
                          ? 'bg-rose-600 text-white'
                          : 'bg-[#16532b] text-white'
                      }`}>
                        {box.label} ({(box.confidence * 100).toFixed(0)}%)
                      </span>
                    </div>
                  ))}
                </>
              )}

              {/* Classification Heatmap */}
              {activeModel === 'CLS' && (
                <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 via-transparent to-green-500/20 flex flex-col justify-between p-4 pointer-events-none">
                  <span className="bg-white text-emerald-800 text-xs font-black px-3 py-1.5 rounded-xl border border-emerald-200 self-start shadow">
                    Lycopene Spectrum: {selectedSample.colorRipenessScore}%
                  </span>
                  <span className="bg-white text-slate-900 text-xs font-black px-3 py-1.5 rounded-xl border border-slate-200 self-center shadow">
                    Computed Grade: {selectedSample.expectedF0}% F₀
                  </span>
                </div>
              )}

              {/* Processing Spinner */}
              {isProcessing && (
                <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center">
                  <div className="w-8 h-8 border-3 border-[#16532b] border-t-transparent rounded-full animate-spin" />
                </div>
              )}
            </div>

            {/* Confidence Slider */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#16532b]" />
                  Confidence NMS Threshold
                </span>
                <span className="font-mono font-black text-[#16532b]">{(confidenceThreshold * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.50"
                max="0.95"
                step="0.05"
                value={confidenceThreshold}
                onChange={e => setConfidenceThreshold(parseFloat(e.target.value))}
                className="w-full accent-[#16532b] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Model Specs & Scores (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Active Model Spec Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 flex-wrap gap-2">
              <div>
                <span className="text-[11px] font-black uppercase text-emerald-700 tracking-wider block font-mono">
                  Active Architecture
                </span>
                <h4 className="text-xl font-black text-slate-900 mt-0.5">
                  {modelInfo.title}
                </h4>
              </div>
              <span className="text-xs font-mono font-bold text-[#16532b] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {modelInfo.latency}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">Weights / Backbone</span>
                <span className="font-black text-slate-900 mt-0.5 block">{modelInfo.weights}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">Evaluation Benchmark</span>
                <span className="font-black text-emerald-700 mt-0.5 block">{modelInfo.mAP}</span>
              </div>
            </div>

            <p className="text-xs text-slate-700 font-medium leading-relaxed bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
              💡 <strong>Core Task:</strong> {modelInfo.purpose}
            </p>
          </div>

          {/* Sample Evaluation Scores */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h5 className="text-xs font-black text-slate-900 uppercase tracking-wide">
                Model Outputs for "{selectedSample.title}"
              </h5>
              <span className={`text-xs font-black px-3 py-1 rounded-lg border ${
                selectedSample.expectedF0 >= 80 
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300' 
                  : 'bg-amber-100 text-amber-800 border-amber-300'
              }`}>
                {selectedSample.expectedGrade}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">Initial Grade (F₀)</span>
                <span className="text-2xl font-black text-[#16532b] mt-1 block">{selectedSample.expectedF0}%</span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">Defects Flagged</span>
                <span className={`text-2xl font-black mt-1 block ${selectedSample.defectCount > 0 ? 'text-amber-600' : 'text-emerald-700'}`}>
                  {selectedSample.defectCount}
                </span>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-400 uppercase block font-mono">Suggested Rate</span>
                <span className="text-2xl font-black text-slate-900 mt-1 block">₹{selectedSample.suggestedPrice}<span className="text-xs text-slate-500 font-normal">/kg</span></span>
              </div>
            </div>

            {/* Detected Defect Bullets */}
            <div className="space-y-2 pt-1">
              <span className="text-xs font-black text-slate-700 uppercase tracking-wide block">Defect Inspection Log:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedSample.defectsDetected.map((d, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200 font-medium">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 ${selectedSample.defectCount > 0 ? 'text-amber-500' : 'text-emerald-600'}`} />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Button */}
            {onApplyGrade && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => onApplyGrade(selectedSample)}
                  className="px-6 py-3 rounded-xl bg-[#16532b] hover:bg-green-800 text-white font-black text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Apply This AI Grade to Listing Form</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

