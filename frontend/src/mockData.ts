import type { CropListing, UserProfile, TransportOption, ChatMessage } from './types';

export const mockFarmer: UserProfile = {
  id: 'farmer_01',
  name: 'Ramesh Patel',
  role: 'FARMER',
  businessName: 'Patel Organic Farms',
  location: 'Nashik Village, Maharashtra',
  rating: 4.9,
  verified: true,
  phoneMasked: '+91 98XXX XXXXX',
  phoneReal: '+91 98221 45892'
};

export const mockWholesaler: UserProfile = {
  id: 'whole_01',
  name: 'Amit Agarwal',
  role: 'WHOLESALER',
  businessName: 'Agarwal Fresh & Produce Syndicate',
  location: 'Vashi APMC Market, Mumbai',
  rating: 4.8,
  verified: true,
  phoneMasked: '+91 91XXX XXXXX',
  phoneReal: '+91 91673 89210'
};

// AI Freshness & Spoilage Degradation Engine
// Formula: F(t) = F_0 * e^(-(λ * [T_env / T_opt] * Δt))
function calculateDynamicFreshness(
  initialQualityF0: number, 
  category: string, 
  hoursSinceHarvest: number
): { currentFreshnessScore: number, predictedShelfLifeHours: number, conditionLabel: string } {
  let lambda = 0.005;
  let tOpt = 20; // Optimal temp
  let maxLife = 5000;
  
  if (category === 'CAT_C') {
    lambda = 0.040; // Fast decay (Perishables)
    tOpt = 15;
    maxLife = 96;
  } else if (category === 'CAT_B') {
    lambda = 0.015; // Medium decay (Onions, Potatoes)
    tOpt = 22;
    maxLife = 2000;
  } else {
    lambda = 0.002; // Slow decay (Grains, Cereals)
    tOpt = 25;
    maxLife = 8000;
  }

  const tEnv = 28; // Simulated ambient Indian summer temperature in transit
  
  // F(t) = F_0 * e^(-(lambda * [T_env / T_opt] * delta_t))
  const freshness = initialQualityF0 * Math.exp(-(lambda * (tEnv / tOpt) * hoursSinceHarvest));
  const currentFreshnessScore = Math.max(0, Math.min(100, Math.round(freshness)));
  const predictedShelfLifeHours = Math.max(0, maxLife - hoursSinceHarvest);

  let conditionLabel = 'OPTIMAL';
  if (currentFreshnessScore < 30) conditionLabel = 'CRITICAL';
  else if (currentFreshnessScore < 50) conditionLabel = 'HIGH_RISK';
  else if (currentFreshnessScore < 70) conditionLabel = 'MODERATE_RISK';
  else if (currentFreshnessScore < 90) conditionLabel = 'GOOD';

  return { currentFreshnessScore, predictedShelfLifeHours, conditionLabel };
}

function parseHoursSinceHarvest(timestamp: string): number {
  if (timestamp.includes('hours ago')) {
    const match = timestamp.match(/(\d+)\s+hours ago/i);
    if (match) return parseInt(match[1]);
  }
  if (timestamp.includes('Days Ago')) {
    const match = timestamp.match(/(\d+)\s+Days Ago/i);
    if (match) return parseInt(match[1]) * 24;
  }
  if (timestamp.includes('Month')) {
    const match = timestamp.match(/(\d+)\s+Month/i);
    if (match) return parseInt(match[1]) * 24 * 30;
  }
  return 12; // default 12 hours
}

const baseMockListings: CropListing[] = [
  {
    id: 'crop_101',
    farmerId: 'farmer_01',
    farmerName: 'Ramesh Patel',
    farmerLocation: 'Nashik, MH',
    distanceKm: 160,
    title: 'Desi Red Tomatoes (Fresh Harvest)',
    variety: 'Hybrid Vaishali Red',
    category: 'CAT_C',
    stockKg: 500,
    askingPricePerKg: 16.50,
    mandiBenchmarkPrice: 15.00,
    aiSuggestedPrice: 16.50,
    harvestTimestamp: 'Today, 6:30 AM (5 hours ago)',
    initialQualityF0: 96,
    currentFreshnessScore: 94,
    predictedShelfLifeHours: 48,
    conditionLabel: 'OPTIMAL',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    views: 124,
    activeRequests: 3
  },
  {
    id: 'crop_102',
    farmerId: 'farmer_01',
    farmerName: 'Ramesh Patel',
    farmerLocation: 'Nashik, MH',
    distanceKm: 160,
    title: 'Nashik Red Onions (Dry Cured)',
    variety: 'N-53 Garwa Special',
    category: 'CAT_B',
    stockKg: 2000,
    askingPricePerKg: 25.00,
    mandiBenchmarkPrice: 22.50,
    aiSuggestedPrice: 24.80,
    harvestTimestamp: '12 Days Ago',
    initialQualityF0: 92,
    currentFreshnessScore: 88,
    predictedShelfLifeHours: 1200,
    conditionLabel: 'GOOD',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80',
    views: 86,
    activeRequests: 2
  },
  {
    id: 'crop_103',
    farmerId: 'farmer_02',
    farmerName: 'Suresh Shinde',
    farmerLocation: 'Pune Rural, MH',
    distanceKm: 95,
    title: 'Fresh Baby Spinach (Palak Bunches)',
    variety: 'Organic Desi Green',
    category: 'CAT_C',
    stockKg: 300,
    askingPricePerKg: 14.00,
    mandiBenchmarkPrice: 12.00,
    aiSuggestedPrice: 13.50,
    harvestTimestamp: 'Today, 8:00 AM (3 hours ago)',
    initialQualityF0: 95,
    currentFreshnessScore: 91,
    predictedShelfLifeHours: 24,
    conditionLabel: 'OPTIMAL',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80',
    views: 142,
    activeRequests: 5
  },
  {
    id: 'crop_104',
    farmerId: 'farmer_03',
    farmerName: 'Kiran Deshmukh',
    farmerLocation: 'Satara, MH',
    distanceKm: 210,
    title: 'Tomatoes (Clearance Batch - Ripe)',
    variety: 'Regular Table Tomato',
    category: 'CAT_C',
    stockKg: 800,
    askingPricePerKg: 10.50,
    mandiBenchmarkPrice: 15.00,
    aiSuggestedPrice: 11.00,
    harvestTimestamp: 'Yesterday, 7:00 AM (28 hours ago)',
    initialQualityF0: 82,
    currentFreshnessScore: 61,
    predictedShelfLifeHours: 12,
    conditionLabel: 'MODERATE_RISK',
    grade: 'Grade B (Standard)',
    imageUrl: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=800&q=80',
    views: 65,
    activeRequests: 1
  },
  {
    id: 'crop_105',
    farmerId: 'farmer_01',
    farmerName: 'Ramesh Patel',
    farmerLocation: 'Nashik, MH',
    distanceKm: 160,
    title: 'Lokwan Golden Wheat (Clean Grain)',
    variety: 'MP Sharbati Special',
    category: 'CAT_A',
    stockKg: 5000,
    askingPricePerKg: 32.00,
    mandiBenchmarkPrice: 30.50,
    aiSuggestedPrice: 32.00,
    harvestTimestamp: 'Stored 3 Months Ago (Moisture 10%)',
    initialQualityF0: 98,
    currentFreshnessScore: 98,
    predictedShelfLifeHours: 4320,
    conditionLabel: 'OPTIMAL',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    views: 45,
    activeRequests: 1
  },
  {
    id: 'crop_106',
    farmerId: 'farmer_04',
    farmerName: 'Vikram Jadhav',
    farmerLocation: 'Ahmednagar, MH',
    distanceKm: 180,
    title: 'Organic Basmati Rice (Paddy Cured)',
    variety: '1121 Extra Long Grain',
    category: 'CAT_A',
    stockKg: 10000,
    askingPricePerKg: 65.00,
    mandiBenchmarkPrice: 62.00,
    aiSuggestedPrice: 65.00,
    harvestTimestamp: 'Stored 6 Months Ago (Zero Spoilage)',
    initialQualityF0: 99,
    currentFreshnessScore: 99,
    predictedShelfLifeHours: 8760,
    conditionLabel: 'OPTIMAL',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    views: 92,
    activeRequests: 4
  },
  // --- NEW CROPS ADDED ---
  // CATEGORY A (Long Life)
  {
    id: 'crop_107',
    farmerId: 'farmer_05',
    farmerName: 'Balasaheb Thorat',
    farmerLocation: 'Solapur, MH',
    distanceKm: 380,
    title: 'Hybrid Pearl Millet (Bajra)',
    variety: 'Kaveri Super',
    category: 'CAT_A',
    stockKg: 3000,
    askingPricePerKg: 22.00,
    mandiBenchmarkPrice: 20.00,
    aiSuggestedPrice: 21.50,
    harvestTimestamp: 'Stored 1 Month Ago',
    initialQualityF0: 97,
    currentFreshnessScore: 97,
    predictedShelfLifeHours: 6000,
    conditionLabel: 'OPTIMAL',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    views: 34,
    activeRequests: 0
  },
  {
    id: 'crop_108',
    farmerId: 'farmer_06',
    farmerName: 'Ganpatrao Mane',
    farmerLocation: 'Latur, MH',
    distanceKm: 420,
    title: 'Soya Bean (High Protein)',
    variety: 'JS 335',
    category: 'CAT_A',
    stockKg: 8000,
    askingPricePerKg: 45.00,
    mandiBenchmarkPrice: 42.00,
    aiSuggestedPrice: 44.50,
    harvestTimestamp: 'Stored 2 Months Ago',
    initialQualityF0: 95,
    currentFreshnessScore: 95,
    predictedShelfLifeHours: 5000,
    conditionLabel: 'OPTIMAL',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    views: 78,
    activeRequests: 2
  },
  {
    id: 'crop_109',
    farmerId: 'farmer_07',
    farmerName: 'Arjun Kadam',
    farmerLocation: 'Nanded, MH',
    distanceKm: 450,
    title: 'Sorghum (Jowar)',
    variety: 'Maldandi',
    category: 'CAT_A',
    stockKg: 4000,
    askingPricePerKg: 28.00,
    mandiBenchmarkPrice: 26.50,
    aiSuggestedPrice: 28.00,
    harvestTimestamp: 'Stored 4 Months Ago',
    initialQualityF0: 99,
    currentFreshnessScore: 98,
    predictedShelfLifeHours: 7000,
    conditionLabel: 'OPTIMAL',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    views: 41,
    activeRequests: 1
  },
  // CATEGORY B (Medium Life)
  {
    id: 'crop_110',
    farmerId: 'farmer_08',
    farmerName: 'Shivaji Bhosle',
    farmerLocation: 'Kolhapur, MH',
    distanceKm: 280,
    title: 'Jaggery Potatoes (Big Size)',
    variety: 'Kufri Jyoti',
    category: 'CAT_B',
    stockKg: 1500,
    askingPricePerKg: 18.00,
    mandiBenchmarkPrice: 15.00,
    aiSuggestedPrice: 17.50,
    harvestTimestamp: '5 Days Ago',
    initialQualityF0: 94,
    currentFreshnessScore: 92,
    predictedShelfLifeHours: 1440,
    conditionLabel: 'OPTIMAL',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
    views: 112,
    activeRequests: 4
  },
  {
    id: 'crop_111',
    farmerId: 'farmer_09',
    farmerName: 'Laxman Pawar',
    farmerLocation: 'Sangli, MH',
    distanceKm: 290,
    title: 'Dried Garlic Bulbs',
    variety: 'Jamnagar White',
    category: 'CAT_B',
    stockKg: 800,
    askingPricePerKg: 110.00,
    mandiBenchmarkPrice: 95.00,
    aiSuggestedPrice: 105.00,
    harvestTimestamp: '15 Days Ago',
    initialQualityF0: 98,
    currentFreshnessScore: 96,
    predictedShelfLifeHours: 2000,
    conditionLabel: 'OPTIMAL',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80',
    views: 89,
    activeRequests: 3
  },
  {
    id: 'crop_112',
    farmerId: 'farmer_10',
    farmerName: 'Ananda Salunkhe',
    farmerLocation: 'Mahabaleshwar, MH',
    distanceKm: 210,
    title: 'Fresh Ginger (Washed)',
    variety: 'Mahim',
    category: 'CAT_B',
    stockKg: 400,
    askingPricePerKg: 85.00,
    mandiBenchmarkPrice: 70.00,
    aiSuggestedPrice: 80.00,
    harvestTimestamp: '3 Days Ago',
    initialQualityF0: 93,
    currentFreshnessScore: 90,
    predictedShelfLifeHours: 900,
    conditionLabel: 'GOOD',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
    views: 67,
    activeRequests: 1
  },
  // CATEGORY C (High Urgency)
  {
    id: 'crop_113',
    farmerId: 'farmer_11',
    farmerName: 'Nitin Kulkarni',
    farmerLocation: 'Pune Outskirts, MH',
    distanceKm: 75,
    title: 'Fresh Coriander (Dhaniya)',
    variety: 'Local Green',
    category: 'CAT_C',
    stockKg: 150,
    askingPricePerKg: 40.00,
    mandiBenchmarkPrice: 35.00,
    aiSuggestedPrice: 38.00,
    harvestTimestamp: 'Today, 5:00 AM (7 hours ago)',
    initialQualityF0: 91,
    currentFreshnessScore: 85,
    predictedShelfLifeHours: 36,
    conditionLabel: 'MODERATE_RISK',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80',
    views: 204,
    activeRequests: 8
  },
  {
    id: 'crop_114',
    farmerId: 'farmer_12',
    farmerName: 'Rajendra More',
    farmerLocation: 'Nashik, MH',
    distanceKm: 155,
    title: 'Green Cauliflower',
    variety: 'Snowball',
    category: 'CAT_C',
    stockKg: 600,
    askingPricePerKg: 20.00,
    mandiBenchmarkPrice: 18.00,
    aiSuggestedPrice: 19.50,
    harvestTimestamp: 'Today, 8:00 AM (4 hours ago)',
    initialQualityF0: 95,
    currentFreshnessScore: 93,
    predictedShelfLifeHours: 72,
    conditionLabel: 'OPTIMAL',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    views: 95,
    activeRequests: 2
  },
  {
    id: 'crop_115',
    farmerId: 'farmer_13',
    farmerName: 'Dattatray Wagh',
    farmerLocation: 'Jalgaon, MH',
    distanceKm: 240,
    title: 'Spicy Green Chilies',
    variety: 'Teja 4',
    category: 'CAT_C',
    stockKg: 250,
    askingPricePerKg: 55.00,
    mandiBenchmarkPrice: 48.00,
    aiSuggestedPrice: 52.00,
    harvestTimestamp: 'Yesterday, 6:00 PM',
    initialQualityF0: 96,
    currentFreshnessScore: 90,
    predictedShelfLifeHours: 96,
    conditionLabel: 'GOOD',
    grade: 'Grade A (Premium)',
    imageUrl: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=800&q=80',
    views: 120,
    activeRequests: 4
  }
];

const generateExtraCrops = (): CropListing[] => {
  const extraCrops: CropListing[] = [];
  const farmers = ['Farmer Ramesh', 'Suresh Shinde', 'Kiran Deshmukh', 'Vikram Jadhav', 'Balasaheb Thorat', 'Ganpatrao Mane', 'Arjun Kadam', 'Shivaji Bhosle', 'Laxman Pawar', 'Ananda Salunkhe', 'Nitin Kulkarni', 'Rajendra More', 'Dattatray Wagh'];
  const locations = ['Nashik, MH', 'Pune Rural, MH', 'Satara, MH', 'Ahmednagar, MH', 'Solapur, MH', 'Latur, MH', 'Nanded, MH', 'Kolhapur, MH', 'Sangli, MH', 'Mahabaleshwar, MH', 'Jalgaon, MH'];

  const categoryConfigs = [
    {
      cat: 'CAT_A',
      baseLife: 5000,
      priceBase: 40,
      groups: [
        {
          bases: ['Wheat', 'Bajra', 'Jowar', 'Barley', 'Oats'],
          adjectives: ['Premium', 'MP Grade', 'Desi', 'Sun-dried', 'Raw'],
          image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Basmati Rice', 'Sona Masuri', 'Kolam Rice', 'Brown Rice'],
          adjectives: ['Export Quality', 'Unpolished', 'A-Grade', 'Premium'],
          image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Soya Bean', 'Chickpeas', 'Toor Dal', 'Moong Dal', 'Urad Dal', 'Red Lentils'],
          adjectives: ['Organic', 'Farm-direct', 'Desi', 'Select'],
          image: 'https://images.unsplash.com/photo-1589150778794-eb54199a68bc?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Turmeric', 'Cumin', 'Mustard', 'Black Pepper', 'Coriander Seeds'],
          adjectives: ['Export Quality', 'Raw', 'Sun-dried', 'Finest'],
          image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Maize', 'Sweet Corn'],
          adjectives: ['Hybrid', 'Traditional', 'Bulk'],
          image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80'
        }
      ]
    },
    {
      cat: 'CAT_B',
      baseLife: 1500,
      priceBase: 30,
      groups: [
        {
          bases: ['Red Onion', 'White Onion', 'Sambhar Onion'],
          adjectives: ['Nashik', 'Pune', 'Cured', 'Medium'],
          image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Potato', 'Sweet Potato', 'Yam', 'Taro Root'],
          adjectives: ['Desi', 'Cold-stored', 'Large', 'Export'],
          image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Garlic'],
          adjectives: ['Premium', 'Washed', 'Giant', 'Special'],
          image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Lemon', 'Orange', 'Sweet Lime'],
          adjectives: ['Seasonal', 'Farm-fresh', 'Juicy'],
          image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Beetroot', 'Carrot', 'Radish', 'Turnip'],
          adjectives: ['Organic', 'Washed', 'Fresh', 'Graded'],
          image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80'
        }
      ]
    },
    {
      cat: 'CAT_C',
      baseLife: 48,
      priceBase: 20,
      groups: [
        {
          bases: ['Tomato', 'Cherry Tomato'],
          adjectives: ['Fresh', 'Farm-fresh', 'Red', 'Juicy'],
          image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Spinach', 'Coriander', 'Mint', 'Fenugreek (Methi)', 'Cabbage'],
          adjectives: ['Organic', 'Morning Harvest', 'Dew-fresh', 'Green'],
          image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Green Chili', 'Capsicum', 'Bell Pepper'],
          adjectives: ['Hand-picked', 'Tender', 'Crisp'],
          image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Cauliflower', 'Broccoli'],
          adjectives: ['Premium', 'Local', 'Export Quality'],
          image: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=800&q=80'
        },
        {
          bases: ['Mango', 'Banana', 'Grapes', 'Papaya', 'Strawberry', 'Watermelon'],
          adjectives: ['Ripe', 'Farm-fresh', 'Export Quality', 'Sweet'],
          image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=800&q=80'
        }
      ]
    }
  ];

  let idCounter = 300;

  categoryConfigs.forEach(c => {
    let combinations: { name: string, image: string }[] = [];
    
    c.groups.forEach(g => {
      g.bases.forEach(base => {
        g.adjectives.forEach(adj => {
          combinations.push({ name: `${adj} ${base}`, image: g.image });
        });
      });
    });

    combinations.sort(() => 0.5 - Math.random());

    while (combinations.length < 100) {
      combinations = [...combinations, ...combinations];
    }
    const selectedNames = combinations.slice(0, 100);

    selectedNames.forEach(item => {
      const distance = Math.floor(Math.random() * 400) + 50;
      const price = c.priceBase + Math.floor(Math.random() * 20);
      
      extraCrops.push({
        id: `crop_${idCounter++}`,
        farmerId: `farmer_${Math.floor(Math.random() * 10) + 1}`,
        farmerName: farmers[Math.floor(Math.random() * farmers.length)],
        farmerLocation: locations[Math.floor(Math.random() * locations.length)],
        distanceKm: distance,
        title: item.name,
        variety: 'Standard Variety',
        category: c.cat as any,
        stockKg: Math.floor(Math.random() * 2000) + 100,
        askingPricePerKg: price,
        mandiBenchmarkPrice: price - 2,
        aiSuggestedPrice: price - 1,
        harvestTimestamp: c.cat === 'CAT_C' ? `Today, ${Math.floor(Math.random() * 8) + 2} hours ago` : `Stored ${Math.floor(Math.random() * 5) + 1} Days Ago`,
        initialQualityF0: 95,
        currentFreshnessScore: 90, // Will be overridden
        predictedShelfLifeHours: 0, // Will be overridden
        conditionLabel: 'OPTIMAL', // Will be overridden
        grade: 'Grade A (Premium)',
        imageUrl: item.image,
        views: Math.floor(Math.random() * 200),
        activeRequests: Math.floor(Math.random() * 5)
      });
    });
  });

  return extraCrops;
};

export const mockListings: CropListing[] = [...baseMockListings, ...generateExtraCrops()].map(crop => {
  const hours = parseHoursSinceHarvest(crop.harvestTimestamp);
  const { currentFreshnessScore, predictedShelfLifeHours, conditionLabel } = calculateDynamicFreshness(crop.initialQualityF0, crop.category, hours);
  
  return {
    ...crop,
    currentFreshnessScore,
    predictedShelfLifeHours,
    conditionLabel: conditionLabel as any
  };
});

export const mockTransportOptions: TransportOption[] = [
  {
    id: 'trans_02',
    model: 'MODEL_2_LOCAL',
    name: 'Santosh Village Tempo (Listed by Farmer Ramesh)',
    vehicleType: 'Mahindra Bolero Pickup (1.5 Ton)',
    driverContact: '+91 94220 81234',
    costPerKm: 25,
    totalDistanceKm: 160,
    totalCostRs: 4000,
    farmerShareRs: 2000,
    wholesalerShareRs: 2000,
    gpsAvailable: false,
    description: 'Trusted local driver personally known to Farmer Ramesh. High reliability for village dirt roads. SMS status check-ins.'
  },
  {
    id: 'trans_01',
    model: 'MODEL_1_PORTER',
    name: 'Porter App Fleet / Shiprocket API',
    vehicleType: 'Tata 407 Commercial Truck (2.5 Ton)',
    driverContact: '+91 98990 12345',
    costPerKm: 35,
    totalDistanceKm: 160,
    totalCostRs: 5600,
    farmerShareRs: 2800,
    wholesalerShareRs: 2800,
    gpsAvailable: true,
    description: 'Instant third-party app booking with automated real-time GPS tracking. Ideal for highway transit to Vashi APMC.'
  },
  {
    id: 'trans_03',
    model: 'MODEL_3_FLEET',
    name: 'AgriConnect Dedicated Transporter Network (Phase 2)',
    vehicleType: 'Eicher Pro Cold Chain Truck (Insulated 3 Ton)',
    driverContact: '+91 97654 32109',
    costPerKm: 45,
    totalDistanceKm: 160,
    totalCostRs: 7200,
    farmerShareRs: 3600,
    wholesalerShareRs: 3600,
    gpsAvailable: true,
    description: 'Registered platform transporter fleet with IoT temperature control (4Â°C - 12Â°C) and automated transit insurance.'
  }
];

export const initialChatMessages: ChatMessage[] = [
  {
    id: 'msg_1',
    senderName: 'System Bot',
    senderRole: 'SYSTEM',
    text: '🔒 Privacy Proxy Active: Personal contact numbers are masked until both parties confirm the order.',
    timestamp: '10:15 AM'
  },
  {
    id: 'msg_2',
    senderName: 'Amit Agarwal (Wholesaler)',
    senderRole: 'WHOLESALER',
    text: 'Namaste Ramesh ji! I saw your Desi Red Tomatoes listing (500 kg). Freshness score is 94% which looks fantastic.',
    timestamp: '10:16 AM'
  },
  {
    id: 'msg_3',
    senderName: 'Ramesh Patel (Farmer)',
    senderRole: 'FARMER',
    text: 'Namaste Amit ji! Yes, harvested just 5 hours ago. All Grade A hand-picked tomatoes. Asking rate is ₹16.50/kg.',
    timestamp: '10:18 AM'
  },
  {
    id: 'msg_4',
    senderName: 'Amit Agarwal (Wholesaler)',
    senderRole: 'WHOLESALER',
    text: 'Can we finalize at ₹16.00/kg for the entire 500 kg batch? Also let us use your local driver Santosh (Model 2) with the 50/50 transport split.',
    timestamp: '10:20 AM'
  }
];
