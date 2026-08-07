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
  }
};
