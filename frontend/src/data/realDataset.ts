export interface RealGradingSample {
  id: string;
  title: string;
  cropName: string;
  category: 'CAT_A' | 'CAT_B' | 'CAT_C';
  imageUrl: string;
  expectedF0: number;
  expectedGrade: string;
  defectCount: number;
  defectsDetected: string[];
  colorRipenessScore: number;
  yoloDetectionBoxes: Array<{
    label: string;
    confidence: number;
    box: { x: number; y: number; w: number; h: number };
  }>;
  suggestedPrice: number;
  origin: string;
}

export interface RealDiseaseSample {
  id: string;
  cropName: string;
  sampleName: string;
  imageUrl: string;
  pathogen: string;
  scientificName: string;
  severity: 'MILD' | 'MODERATE' | 'SEVERE' | 'HEALTHY';
  confidence: number;
  symptoms: string[];
  chemicalTreatment: string;
  organicTreatment: string;
  preventionTip: string;
}

export const REAL_GRADING_SAMPLES: RealGradingSample[] = [
  {
    id: 'sample_tomato_grade_a',
    title: 'Nashik Desi Tomatoes (Premium Grade A)',
    cropName: 'Red Tomatoes',
    category: 'CAT_C',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    expectedF0: 96,
    expectedGrade: 'Grade A (Export / Supermarket)',
    defectCount: 0,
    defectsDetected: ['Zero surface cracks', 'Zero fungal blemishes', 'Uniform calyx retention'],
    colorRipenessScore: 95.8,
    yoloDetectionBoxes: [
      { label: 'Firm Tomato', confidence: 0.98, box: { x: 20, y: 15, w: 60, h: 65 } }
    ],
    suggestedPrice: 18.50,
    origin: 'Pimpalgaon, Nashik, Maharashtra'
  },
  {
    id: 'sample_tomato_grade_b',
    title: 'Desi Tomatoes (Slight Surface Sunscald - Grade B)',
    cropName: 'Red Tomatoes',
    category: 'CAT_C',
    imageUrl: 'https://images.unsplash.com/photo-1546470427-e26264be0b11?auto=format&fit=crop&w=800&q=80',
    expectedF0: 74,
    expectedGrade: 'Grade B (Local Mandi Processing)',
    defectCount: 2,
    defectsDetected: ['Mild sunscald on upper shoulder', 'Slight skin micro-crack'],
    colorRipenessScore: 78.2,
    yoloDetectionBoxes: [
      { label: 'Sunscald Lesion', confidence: 0.89, box: { x: 35, y: 22, w: 25, h: 20 } },
      { label: 'Skin Micro-crack', confidence: 0.84, box: { x: 55, y: 48, w: 18, h: 12 } }
    ],
    suggestedPrice: 13.00,
    origin: 'Dindori, Nashik, Maharashtra'
  },
  {
    id: 'sample_onion_grade_a',
    title: 'Lasalgaon Red Onions (Cured Grade A)',
    cropName: 'Red Onions',
    category: 'CAT_B',
    imageUrl: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80',
    expectedF0: 94,
    expectedGrade: 'Grade A (Prime Storage Viable)',
    defectCount: 0,
    defectsDetected: ['Tight dry outer scales', 'Closed dry neck', 'Zero sprouting'],
    colorRipenessScore: 92.5,
    yoloDetectionBoxes: [
      { label: 'Prime Red Onion', confidence: 0.96, box: { x: 18, y: 18, w: 65, h: 62 } }
    ],
    suggestedPrice: 24.00,
    origin: 'Lasalgaon Mandi Hub, Maharashtra'
  }
];

export const REAL_DISEASE_SAMPLES: RealDiseaseSample[] = [
  {
    id: 'disease_early_blight',
    cropName: 'Tomato Leaf',
    sampleName: 'Early Blight (Alternaria solani)',
    imageUrl: 'https://images.unsplash.com/photo-1598512752271-33f913a5af13?auto=format&fit=crop&w=800&q=80',
    pathogen: 'Early Blight Fungus',
    scientificName: 'Alternaria solani',
    severity: 'MODERATE',
    confidence: 96.4,
    symptoms: [
      'Concentric target-board rings with yellow halos on lower foliage',
      'Stem collar lesions',
      'Premature leaf defoliation reducing photosynthesis'
    ],
    chemicalTreatment: 'Foliar spray of Mancozeb 75% WP @ 2.5 g/L or Chlorothalonil 75% WP @ 2.0 g/L.',
    organicTreatment: 'Spray 5% Neem Seed Kernel Extract (NSKE) or Copper Hydroxide (2 g/L).',
    preventionTip: 'Switch from sprinkler to drip irrigation to prevent water splash onto lower leaves. Prune ground-touching foliage.'
  },
  {
    id: 'disease_late_blight',
    cropName: 'Tomato / Potato Leaf',
    sampleName: 'Late Blight (Phytophthora infestans)',
    imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985c?auto=format&fit=crop&w=800&q=80',
    pathogen: 'Oomycete Water Mold',
    scientificName: 'Phytophthora infestans',
    severity: 'SEVERE',
    confidence: 98.2,
    symptoms: [
      'Rapidly spreading water-soaked dark lesions on leaf tips',
      'White downy fungal mildew on undersides during high humidity',
      'Foul odor and sudden foliage collapse'
    ],
    chemicalTreatment: 'Immediate systemic spray of Metalaxyl 8% + Mancozeb 64% WP (Ridomil MZ @ 2.5 g/L).',
    organicTreatment: 'Spray Bordeaux mixture 1% or Trichoderma harzianum bio-fungicide @ 5 g/L.',
    preventionTip: 'Urgent harvest isolation. High humidity (>80%) accelerates spore transmission across field boundaries.'
  },
  {
    id: 'disease_healthy_leaf',
    cropName: 'Tomato Leaf',
    sampleName: 'Healthy Leaf (Zero Pathogens Detected)',
    imageUrl: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    pathogen: 'None (Healthy Plant)',
    scientificName: 'Solanum lycopersicum',
    severity: 'HEALTHY',
    confidence: 99.1,
    symptoms: [
      'Uniform chlorophyll distribution',
      'Intact cell margins and vigorous leaf turgor',
      'Zero lesion, necrosis, or virus vector activity'
    ],
    chemicalTreatment: 'None required. Plant is in prime metabolic vigor.',
    organicTreatment: 'Apply prophylactic spray of fermented Jeevamrutha or seaweed extract (2 ml/L) to maintain immunity.',
    preventionTip: 'Maintain current drip irrigation and companion marigold border rows.'
  }
];
