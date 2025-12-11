// src/store/store.ts
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { authSlice } from "./slices/authSlice";
import { dreamSlice } from "./slices/dreamSlice";
import { interpretationSlice } from "./slices/interpretationSlice";
import { uiSlice } from "./slices/uiSlice";

export const useStore = create(
  devtools(
    persist(
      (...a) => ({
        ...authSlice(...a),
        ...dreamSlice(...a),
        ...interpretationSlice(...a),
        ...uiSlice(...a),
      }),
      {
        name: "visions-storage",
      }
    )
  )
);