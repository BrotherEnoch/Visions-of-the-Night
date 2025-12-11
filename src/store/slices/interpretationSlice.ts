// src/store/slices/interpretationSlice.ts
import { StateCreator } from "zustand";
import { interpretationService } from "@/services/interpretation.service";

export interface InterpretationState {
  interpretation: any;
  loading: boolean;
  fetchInterpretation: (dreamId: string) => Promise<void>;
  regenerate: (id: string) => Promise<void>;
}

export const interpretationSlice: StateCreator<InterpretationState> = (set) => ({
  interpretation: null,
  loading: false,

  fetchInterpretation: async (dreamId) => {
    set({ loading: true });
    const interpretation = await interpretationService.getInterpretation(dreamId);
    set({ interpretation, loading: false });
  },

  regenerate: async (id) => {
    set({ loading: true });
    const interpretation = await interpretationService.regenerateInterpretation(id);
    set({ interpretation, loading: false });
  },
});