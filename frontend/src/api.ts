import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const api = {
  gradeCrop: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await axios.post(`${API_URL}/crops/grade`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
  },
  createCrop: async (cropData: any, farmerId: number) => {
    const res = await axios.post(`${API_URL}/crops?farmer_id=${farmerId}`, cropData);
    return res.data;
  },
  getCrops: async (wholesalerId: number) => {
    const res = await axios.get(`${API_URL}/crops?wholesaler_id=${wholesalerId}`);
    return res.data;
  },
  getFarmerCrops: async (farmerId: number) => {
    const res = await axios.get(`${API_URL}/crops/farmer/mine?farmer_id=${farmerId}`);
    return res.data;
  },
  sendChat: async (senderId: number, receiverId: number, message: string) => {
    const res = await axios.post(`${API_URL}/chat?sender_id=${senderId}`, {
      receiver_id: receiverId,
      message
    });
    return res.data;
  },
  getChats: async (userId: number, otherUserId: number) => {
    const res = await axios.get(`${API_URL}/chat/${userId}?other_user_id=${otherUserId}`);
    return res.data;
  },
  createBuyRequest: async (cropId: number, wholesalerId: number, qty: number, price: number) => {
    const res = await axios.post(`${API_URL}/requests?crop_id=${cropId}&wholesaler_id=${wholesalerId}&qty=${qty}&price=${price}`);
    return res.data;
  },
  createEscrow: async (buyRequestId: number, freightCost: number) => {
    const res = await axios.post(`${API_URL}/escrow`, {
      buy_request_id: buyRequestId,
      total_freight_cost: freightCost
    });
    return res.data;
  },
  getWeather: async (city: string = 'Nashik') => {
    const res = await axios.get(`${API_URL}/api/weather?city=${encodeURIComponent(city)}`);
    return res.data;
  },
  recommendCrops: async (params: { season: string; soil_type: string; water_availability: string; land_acres: number }) => {
    const res = await axios.post(`${API_URL}/api/advisory/recommend-crops`, params);
    return res.data;
  },
  getFertilizerAdvice: async (params: { crop: string; acres: number; growth_stage: string; soil_deficiency: string }) => {
    const res = await axios.post(`${API_URL}/api/advisory/fertilizer`, params);
    return res.data;
  },
  getBoundaryCrops: async (mainCrop: string = 'Tomato') => {
    const res = await axios.get(`${API_URL}/api/advisory/boundary-crops?main_crop=${encodeURIComponent(mainCrop)}`);
    return res.data;
  },
  predictDisease: async (sampleType: string = 'early_blight') => {
    const res = await axios.post(`${API_URL}/crops/disease-predict?sample_type=${encodeURIComponent(sampleType)}`);
    return res.data;
  },
  gradeCropV2: async (modelVariant: string = 'detect', cropName: string = 'tomato') => {
    const res = await axios.post(`${API_URL}/crops/grade-v2?model_variant=${encodeURIComponent(modelVariant)}&crop_name=${encodeURIComponent(cropName)}`);
    return res.data;
  },
  getNearbyMarkets: async (cropName?: string) => {
    const query = cropName ? `?crop_name=${encodeURIComponent(cropName)}` : '';
    const res = await axios.get(`${API_URL}/api/markets/nearby${query}`);
    return res.data;
  },
  evaluateMitigation: async (params: { crop_name: string; f0_score: number; category: string; hours_since_harvest: number; status?: string }) => {
    const res = await axios.post(`${API_URL}/api/mitigation/evaluate`, params);
    return res.data;
  },
  getAgmarknetRates: async (category?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'ALL') params.append('category', category);
    if (search) params.append('search', search);
    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await axios.get(`${API_URL}/api/market-rates/agmarknet${query}`);
    return res.data;
  }
};
