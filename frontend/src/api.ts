import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const api = {
  signup: async (params: { name: string; phone: string; password: string; role: string; location: string }) => {
    const res = await axios.post(`${API_URL}/auth/signup`, params);
    return res.data;
  },
  login: async (params: { username: string; password: string; role?: string }) => {
    const res = await axios.post(`${API_URL}/auth/login`, params);
    return res.data;
  },
  gradeCrop: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await axios.post(`${API_URL}/crops/grade`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
  },
  createCrop: async (cropData: any, farmerId: number = 1) => {
    const res = await axios.post(`${API_URL}/crops?farmer_id=${farmerId}`, cropData);
    return res.data;
  },
  getCrops: async (wholesalerId: number) => {
    const res = await axios.get(`${API_URL}/crops?wholesaler_id=${wholesalerId}`);
    return res.data;
  },
  getCropsFeed: async () => {
    const res = await axios.get(`${API_URL}/crops/feed`);
    return res.data;
  },
  getFarmerCrops: async (farmerId: number) => {
    const res = await axios.get(`${API_URL}/crops/farmer/mine?farmer_id=${farmerId}`);
    return res.data;
  },
  getRequestsFeed: async (role: string = 'FARMER', userId: number = 1) => {
    const res = await axios.get(`${API_URL}/api/requests/feed?role=${encodeURIComponent(role)}&user_id=${userId}`);
    return res.data;
  },
  updateRequestStatus: async (requestId: number, statusVal: 'confirmed' | 'rejected') => {
    const res = await axios.post(`${API_URL}/api/requests/${requestId}/status?status_val=${encodeURIComponent(statusVal)}`);
    return res.data;
  },
  getEscrowFeed: async () => {
    const res = await axios.get(`${API_URL}/api/escrow/feed`);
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
  getWeather: async (city: string = 'Nashik', refresh: boolean = false) => {
    const res = await axios.get(`${API_URL}/api/weather?city=${encodeURIComponent(city)}${refresh ? '&refresh=true' : ''}`);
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
  predictDisease: async (params: { file?: File | null; imageUrl?: string; sampleType?: string } | string = 'early_blight') => {
    if (typeof params === 'string') {
      const res = await axios.post(`${API_URL}/crops/disease-predict?sample_type=${encodeURIComponent(params)}`);
      return res.data;
    }
    const formData = new FormData();
    if (params.file) formData.append('file', params.file);
    if (params.imageUrl) formData.append('image_url', params.imageUrl);
    const st = params.sampleType || 'early_blight';
    const res = await axios.post(`${API_URL}/crops/disease-predict?sample_type=${encodeURIComponent(st)}`, formData);
    return res.data;
  },
  gradeCropV2: async (params: {
    file?: File | null;
    imageUrl?: string;
    modelVariant?: string;
    cropName?: string;
    confidenceThreshold?: number;
    sourceLabel?: string;
  }) => {
    const formData = new FormData();
    if (params.file) formData.append('file', params.file);
    if (params.imageUrl) formData.append('image_url', params.imageUrl);
    if (params.sourceLabel) formData.append('source_label', params.sourceLabel);
    const variant = params.modelVariant || 'detect';
    const crop = params.cropName || 'auto';
    const thresh = params.confidenceThreshold ?? 0.7;
    const res = await axios.post(
      `${API_URL}/crops/grade-v2?model_variant=${encodeURIComponent(variant)}&crop_name=${encodeURIComponent(crop)}&confidence_threshold=${thresh}`,
      formData
    );
    return res.data;
  },
  compareInspectionModes: async (params: {
    file?: File | null;
    imageUrl?: string;
    cropName?: string;
    confidenceThreshold?: number;
    sourceLabel?: string;
  }) => {
    const formData = new FormData();
    if (params.file) formData.append('file', params.file);
    if (params.imageUrl) formData.append('image_url', params.imageUrl);
    if (params.sourceLabel) formData.append('source_label', params.sourceLabel);
    const crop = params.cropName || 'auto';
    const thresh = params.confidenceThreshold ?? 0.7;
    const res = await axios.post(
      `${API_URL}/crops/compare-modes?crop_name=${encodeURIComponent(crop)}&confidence_threshold=${thresh}`,
      formData
    );
    return res.data;
  },
  getRecentInspections: async (limit: number = 6) => {
    const res = await axios.get(`${API_URL}/crops/inspections?limit=${limit}`);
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
  getAgmarknetRates: async (category?: string, search?: string, refresh: boolean = false) => {
    const params = new URLSearchParams();
    if (category && category !== 'ALL') params.append('category', category);
    if (search) params.append('search', search);
    if (refresh) params.append('refresh', 'true');
    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await axios.get(`${API_URL}/api/market-rates/agmarknet${query}`);
    return res.data;
  },
  getTransporterProfile: async (phone: string) => {
    const res = await axios.get(`${API_URL}/api/transporter/profile?phone=${encodeURIComponent(phone)}`);
    return res.data;
  },
  saveTransporterProfile: async (profile: any) => {
    const res = await axios.put(`${API_URL}/api/transporter/profile`, profile);
    return res.data;
  },
  assistantChat: async (params: {
    role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
    userPhone: string;
    userName?: string;
    message: string;
    language: string;
    file?: File | null;
  }) => {
    const fd = new FormData();
    fd.append('role', params.role);
    fd.append('user_phone', params.userPhone);
    if (params.userName) fd.append('user_name', params.userName);
    fd.append('message', params.message);
    fd.append('language', params.language);
    if (params.file) fd.append('file', params.file);
    const res = await axios.post(`${API_URL}/api/assistant/chat`, fd);
    return res.data;
  },
  assistantExecuteAction: async (params: {
    role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS';
    user_phone: string;
    user_name?: string;
    action_type: string;
    params: Record<string, any>;
    language: string;
  }) => {
    const res = await axios.post(`${API_URL}/api/assistant/execute-action`, params);
    return res.data;
  },
  getAssistantHistory: async (role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS', userPhone: string) => {
    const res = await axios.get(`${API_URL}/api/assistant/history?role=${encodeURIComponent(role)}&user_phone=${encodeURIComponent(userPhone)}`);
    return res.data;
  },
  clearAssistantHistory: async (role: 'FARMER' | 'WHOLESALER' | 'LOGISTICS', userPhone: string) => {
    const res = await axios.delete(`${API_URL}/api/assistant/history?role=${encodeURIComponent(role)}&user_phone=${encodeURIComponent(userPhone)}`);
    return res.data;
  },
};
