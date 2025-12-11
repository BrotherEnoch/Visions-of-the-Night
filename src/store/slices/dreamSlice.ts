// src/store/slices/dreamSlice.ts
import { StateCreator } from "zustand";
import { dreamService } from "@/services/dream.service";

export interface DreamState {
  dreams: any[];
  currentDream: any;
  loading: boolean;
  fetchDreams: () => Promise<void>;
  createDream: (dream: any) => Promise<void>;
  setCurrentDream: (dream: any) => void;
}

export const dreamSlice: StateCreator<DreamState> = (set) => ({
  dreams: [],
  currentDream: null,
  loading: false,

  fetchDreams: async () => {
    set({ loading: true });
    const dreams = await dreamService.getDreams();
    set({ dreams, loading: false });
  },

  createDream: async (dream) => {
    set({ loading: true });
    await dreamService.createDream(dream);
    set({ loading: false });
  },

  setCurrentDream: (dream) => set({ currentDream: dream }),
});