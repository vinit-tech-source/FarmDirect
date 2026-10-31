import React, { useState } from 'react';
import { 
  Sprout, Shield, DollarSign, Bug, Wind, Droplets, 
  Layers, CheckCircle, Info, Sparkles, ChevronRight, Zap
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface BoundaryCrop {
  name: string;
  marathiName: string;
  hindiName: string;
  role: 'TRAP_CROP' | 'PEST_BARRIER' | 'NITROGEN_FIXER' | 'WINDBREAK_SOIL';
  roleLabel: string;
  targetPest: string;
  plantingRatio: string;
  extraIncomePerAcre: number;
  agronomicBenefit: string;
}

const BOUNDARY_MATRIX: Record<string, { mainCrop: string; boundaryCrops: BoundaryCrop[] }> = {
  'Tomato': {
    mainCrop: 'Desi / Hybrid Tomatoes',
    boundaryCrops: [
      {
        name: 'African Tall Marigold',
        marathiName: 'आफ्रिकन झेंडू',
        hindiName: 'गेंदा (मैरीगोल्ड)',
        role: 'TRAP_CROP',
        roleLabel: 'Natural Trap Crop & Nematode Suppressor',
        targetPest: 'Tomato Fruit Borer (Helicoverpa armigera) & Root-Knot Nematodes',
        plantingRatio: '1 border row on all 4 perimeters, plus 1 row every 16 tomato rows',
        extraIncomePerAcre: 18500,
        agronomicBenefit: 'Bright yellow flowers attract female moths to lay eggs on marigold rather than tomatoes. Root exudates release α-terthienyl which paralyzes soil nematodes.'
      },
      {
        name: 'Vetiver / Napier Grass',
        marathiName: 'वाळा / नेपिअर गवत',
        hindiName: 'खस (वेटिवर) / नेपियर घास',
        role: 'WINDBREAK_SOIL',
        roleLabel: 'Windbreak & Bund Soil Binder',
        targetPest: 'Soil erosion, heavy wind lodging, and moisture runoff',
        plantingRatio: 'Double-dense hedge along outer farm bund borders',
        extraIncomePerAcre: 6000,
        agronomicBenefit: 'Deep sponge-like fibrous roots prevent topsoil loss during heavy monsoon showers and supply nutritious green fodder for farm cattle.'
      },
      {
        name: 'Pigeon Pea (Tur / Arhar)',
        marathiName: 'तूर',
        hindiName: 'अरहर (तूर दाल)',
        role: 'NITROGEN_FIXER',
        roleLabel: 'Boundary Nitrogen Fixer',
        targetPest: 'Depleted boundary soil nutrients',
        plantingRatio: 'Plant along northern and eastern boundary lines',
        extraIncomePerAcre: 12000,
        agronomicBenefit: 'Fixes up to 40 kg N/ha naturally through root nodules, reducing chemical urea fertilizer needs for subsequent seasons.'
      }
    ]
  },
  'Onion': {
    mainCrop: 'Nashik Red Onions',
    boundaryCrops: [
      {
        name: 'Coriander (Dhaniya)',
        marathiName: 'कोथिंबीर',
        hindiName: 'धनिया',
        role: 'PEST_BARRIER',
        roleLabel: 'Pungent Aroma Pest Repellent',
        targetPest: 'Onion Thrips (Thrips tabaci) & Leaf Miners',
        plantingRatio: '2 dense border lines along all irrigation channel ridges',
        extraIncomePerAcre: 14000,
        agronomicBenefit: 'Strong essential oil aroma masks onion volatile scents, confusing thrips and attracting natural predatory hoverflies.'
      },
      {
        name: 'Garlic Perimeter Strips',
        marathiName: 'लसूण',
        hindiName: 'लहसुन',
        role: 'TRAP_CROP',
        roleLabel: 'Fungal & Insect Barrier',
        targetPest: 'Fungal damping-off spores and surface mites',
        plantingRatio: 'Outer 3 border rows on all plot perimeters',
        extraIncomePerAcre: 22000,
        agronomicBenefit: 'High allicin content serves as an organic fungicide barrier, preventing neighboring farm spore transmission into active onion beds.'
      }
    ]
  },
  'Chilli / Capsicum': {
    mainCrop: 'Green Chillies & Capsicum',
    boundaryCrops: [
      {
        name: 'Yellow Mustard',
        marathiName: 'मोहरी',
        hindiName: 'पीली सरसों',
        role: 'TRAP_CROP',
        roleLabel: 'Thrip & Aphid Trap Crop',
        targetPest: 'Chilli Thrips (Scirtothrips dorsalis) & Yellow Mites',
        plantingRatio: '2 border rows around the field perimeter 10 days before chilli transplant',
        extraIncomePerAcre: 9500,
        agronomicBenefit: 'Flowering mustard serves as a primary attractant for sap-sucking pests, keeping delicate chilli flowers virus-free (Murda disease protection).'
      },
      {
        name: 'Castor Plant Barrier',
        marathiName: 'एरंडी',
        hindiName: 'अरंडी (कैस्टर)',
        role: 'WINDBREAK_SOIL',
        roleLabel: 'Toll Windbreak & Spodoptera Trap',
        targetPest: 'Armyworm (Spodoptera litura) and hot desiccating winds',
        plantingRatio: 'Single line planted at 2-meter spacing on boundary',
        extraIncomePerAcre: 5000,
        agronomicBenefit: 'Broad leaves attract tobacco caterpillars for easy physical egg cluster destruction while shielding chillies from wind scorch.'
      }
    ]
  },
  'Soybean': {
    mainCrop: 'Soybean',
    boundaryCrops: [
      {
        name: 'Pigeon Pea (Tur / Arhar)',
        marathiName: 'तूर',
        hindiName: 'अरहर (तूर दाल)',
        role: 'NITROGEN_FIXER',
        roleLabel: 'Classic Inter & Boundary Companion',
        targetPest: 'Nutrient exhaustion & pod borers',
        plantingRatio: '4:2 or 6:2 strip boundary border',
        extraIncomePerAcre: 16000,
        agronomicBenefit: 'Deep taproot system opens subsoil layers for soybean shallow roots while breaking monoculture pest build-up.'
      }
    ]
  }
};

export const BoundaryCroppingGuide: React.FC = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language || 'en';

  const [selectedCrop, setSelectedCrop] = useState<string>('Tomato');

  const currentData = BOUNDARY_MATRIX[selectedCrop] || BOUNDARY_MATRIX['Tomato'];
  const totalExtraIncome = currentData.boundaryCrops.reduce((acc, curr) => acc + curr.extraIncomePerAcre, 0);

  const getRoleBadge = (role: BoundaryCrop['role'], label: string) => {
    switch (role) {
      case 'TRAP_CROP':
        return (
          <span className="flex items-center gap-1.5 text-xs font-mono font-black px-3 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-200">
            <Bug className="w-3.5 h-3.5 text-rose-600" />
            {label}
          </span>
        );
      case 'PEST_BARRIER':
        return (
          <span className="flex items-center gap-1.5 text-xs font-mono font-black px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
            <Shield className="w-3.5 h-3.5 text-amber-600" />
            {label}
          </span>
        );
      case 'NITROGEN_FIXER':
        return (
          <span className="flex items-center gap-1.5 text-xs font-mono font-black px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
            <Sprout className="w-3.5 h-3.5 text-emerald-600" />
            {label}
          </span>
        );
      case 'WINDBREAK_SOIL':
        return (
          <span className="flex items-center gap-1.5 text-xs font-mono font-black px-3 py-1 rounded-full bg-sky-100 text-sky-800 border border-sky-200">
            <Wind className="w-3.5 h-3.5 text-sky-600" />
            {label}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16532b] flex items-center justify-center shadow-sm shrink-0">
            <Layers className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Agro-Ecology Protocol
              </span>
              <h3 className="text-xl font-black text-slate-900">Multiple Crops at Boundary (Companion Planting)</h3>
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Protect main crops from pests, eliminate synthetic insecticide sprays, and generate up to ₹{totalExtraIncome.toLocaleString('en-IN')}/acre in secondary border harvests
            </p>
          </div>
        </div>

        {/* Main Crop Switcher */}
        <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200 shrink-0">
          <span className="text-xs font-mono font-bold text-slate-600 ml-1">Main Crop:</span>
          {Object.keys(BOUNDARY_MATRIX).map(cropKey => (
            <button
              key={cropKey}
              onClick={() => setSelectedCrop(cropKey)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                selectedCrop === cropKey
                  ? 'bg-[#16532b] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {cropKey}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Canvas Diagram of Farm Boundary Architecture */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 flex-wrap gap-2">
          <div>
            <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#16532b]" />
              Visual Farm Layout Architecture ({currentData.mainCrop})
            </h4>
            <p className="text-xs text-slate-500 font-medium">
              Concentric multi-tier crop zoning recommended by ICAR & MPKV Rahuri
            </p>
          </div>
          <span className="text-xs font-mono font-black text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-full border border-emerald-200">
            +₹{totalExtraIncome.toLocaleString('en-IN')} / Acre Potential Extra Yield
          </span>
        </div>

        {/* Visual Simulated Field Box */}
        <div className="relative rounded-2xl overflow-hidden border-2 border-dashed border-emerald-300 p-6 bg-emerald-50/40">
          
          {/* Outer Boundary Layer Tag */}
          <div className="absolute top-3 left-3 bg-emerald-100 border border-emerald-300 text-emerald-900 text-[11px] font-mono font-black uppercase px-2.5 py-1 rounded shadow-xs">
            Outer Bund: Vetiver / Tur Barrier
          </div>
          <div className="absolute top-3 right-3 bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-mono font-black uppercase px-2.5 py-1 rounded shadow-xs">
            Trap Border: African Marigold
          </div>

          {/* Inner Central Field */}
          <div className="rounded-xl bg-white p-6 border-2 border-emerald-600/40 shadow-sm text-center my-6 space-y-2">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full text-xs font-black border border-emerald-300">
              <Sprout className="w-4 h-4 text-[#16532b]" />
              CENTRAL CASH PLOT (75% Land Area)
            </div>
            <h5 className="text-2xl font-black text-slate-900">{currentData.mainCrop}</h5>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Main harvest batch destined for high-purity FarmDirect wholesale listing (Targeted Quality Grade F₀ ≥ 94%).
            </p>
          </div>

          {/* Surrounding Boundary Strips Info Chips */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {currentData.boundaryCrops.map((b, idx) => (
              <div key={idx} className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-900">
                    {currentLang === 'mr' ? b.marathiName : currentLang === 'hi' ? b.hindiName : b.name}
                  </span>
                  <span className="text-xs font-mono font-black text-emerald-700">+₹{b.extraIncomePerAcre.toLocaleString()}</span>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-1 leading-snug line-clamp-2">
                  {b.agronomicBenefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Boundary Crop Cards */}
      <div className="space-y-4">
        <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide font-mono">
          Companion & Boundary Crop Action Specs
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {currentData.boundaryCrops.map((crop, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-emerald-600 transition-all flex flex-col justify-between space-y-4 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h5 className="text-base font-black text-slate-900">
                      {currentLang === 'mr' ? crop.marathiName : currentLang === 'hi' ? crop.hindiName : crop.name}
                    </h5>
                    <span className="text-xs font-medium text-slate-500">
                      {crop.name}
                    </span>
                  </div>
                  <div className="text-right bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block">Extra Profit</span>
                    <span className="text-sm font-mono font-black text-emerald-700">
                      +₹{crop.extraIncomePerAcre.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div>
                  {getRoleBadge(crop.role, crop.roleLabel)}
                </div>

                <div className="space-y-2 text-xs">
                  <p className="text-slate-700 font-medium leading-relaxed">
                    🎯 <strong className="text-slate-900">Primary Target:</strong> {crop.targetPest}
                  </p>
                  <p className="text-slate-700 font-medium leading-relaxed">
                    📐 <strong className="text-slate-900">Planting Pattern:</strong> {crop.plantingRatio}
                  </p>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-medium leading-relaxed">
                    💡 {crop.agronomicBenefit}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
