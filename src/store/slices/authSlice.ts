// src/store/slices/authSlice.ts
import { StateCreator } from "zustand";
import { authService } from "@/services/auth.service";

export interface AuthState {
  user: any;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  loadUser: () => Promise<void>;
}

export const authSlice: StateCreator<AuthState> = (set) => ({
  user: null,
  isAuthenticated: false,
  loading: true,

  login: async (email, password) => {
    set({ loading: true });
    const user = await authService.login({ email, password });
    set({ user, isAuthenticated: true, loading: false });
  },

  register: async (data) => {
    set({ loading: true });
    await authService.register(data);
    set({ loading: false });
  },

  logout: () => {
    authService.logout();
    set({ user: null, isAuthenticated: false });
  },

  loadUser: async () => {
    try {
      const user = await authService.getCurrentUser();
      set({ user, isAuthenticated: true });
    } catch {
      set({ isAuthenticated: false });
    } finally {
      set({ loading: false });
    }
  },
});