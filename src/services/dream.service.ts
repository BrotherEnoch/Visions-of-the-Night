// src/services/dream.service.ts
import api from "./api.service";

export const dreamService = {
  createDream: async (dream: any) => {
    const response = await api.post("/dreams", dream);
    return response.data;
  },

  getDreams: async () => {
    const response = await api.get("/dreams");
    return response.data;
  },

  getDream: async (id: string) => {
    const response = await api.get(`/dreams/${id}`);
    return response.data;
  },

  updateDream: async (id: string, updates: any) => {
    const response = await api.put(`/dreams/${id}`, updates);
    return response.data;
  },

  deleteDream: async (id: string) => {
    await api.delete(`/dreams/${id}`);
  },
}; 
