// src/utils/constants.ts
export const APP_NAME = "Visions of the Night";
export const APP_DESCRIPTION = "Where dreams meet divine interpretation";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4002/api";

export const ROUTES = {
  HOME: "/",
  DASHBOARD: "/dashboard",
  NEW_DREAM: "/new-dream",
  HISTORY: "/history",
  SYMBOLS: "/symbols",
  SETTINGS:, "/settings",
  HELP: "/help",
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
};

export const BIBLE_VERSIONS = ["NIV", "ESV", "KJV", "NASB", "NKJV"] as const;

export const EMOTION_OPTIONS = [
  "Peaceful",
  "Joyful",
  "Afraid",
  "Confused",
  "Angry",
  "Sad",
  "Hopeful",
  "Overwhelmed",
  "Excited",
  "Calm",
];

export const INTERPRETATION_STYLES = {
  BALANCED: "balanced",
  BIBLICAL: "biblical",
  PROPHETIC: "prophetic",
  PSYCHOLOGICAL: "psychological",
} as const;