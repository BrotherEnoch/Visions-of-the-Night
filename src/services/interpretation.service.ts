// src/services/interpretation.service.ts
import api from "./api.service";

export const interpretationService = {
  getInterpretation: async (dreamId: string) => {
    const response = await api.get(`/interpretations/${dreamId}`);
    return response.data;
  },

  regenerateInterpretation: async (interpretationId: string) => {
    const response = await api.post(`/interpretations/${interpretationId}/regenerate`);
    return response.data;
  },

  submitFeedback: async (interpretationId: string, feedback: { rating: number; comment?: string }) => {
    await api.post(`/interpretations/${interpretationId}/feedback`, feedback);
  },
};