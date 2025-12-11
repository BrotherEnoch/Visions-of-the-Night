// src/store/slices/uiSlice.ts
import { StateCreator } from "zustand";

export interface UIState {
  toast: { message: string; type: "success" | "error" | "info" } | null;
  modal: { isOpen: boolean; content: React.ReactNode };
  showToast: (message: string, type?: UIState["toast"]["type"]) => void;
  hideToast: () => void;
  openModal: (content: React.ReactNode) => void;
  closeModal: () => void;
}

export const uiSlice: StateCreator<UIState> = (set) => ({
  toast: null,
  modal: { isOpen: false, content: null },

  showToast: (message, type = "info") => {
    set({ toast: { message, type } });
    setTimeout(() => set({ toast: null }), 5000);
  },

  hideToast: () => set({ toast: null }),

  openModal: (content) => set({ modal: { isOpen: true, content } }),

  closeModal: () => set({ modal: { isOpen: false, content: null } }),
});