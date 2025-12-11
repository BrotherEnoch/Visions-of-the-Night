// src/services/symbol.service.ts
import api from "./api.service";

export const symbolService = {
  getSymbols: async () => {
    const response = await api.get("/symbols");
    return response.data;
  },

  searchSymbols: async (query: string) => {
    const response = await api.post("/symbols/search", { query });
    return response.data;
  },

  getSymbolDetail: async (id: string) => {
    const response = await api.get(`/symbols/${id}`);
    return response.data;
  },
};