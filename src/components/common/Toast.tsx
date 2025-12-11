// src/components/common/Toast.tsx
"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
  duration?: number;
}

export const Toast = ({ message, type = "info", onClose, duration = 5000 }: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className={cn(
      "fixed bottom-8 left-1/2 -translate-x-1/2 z-50",
      "flex items-center gap-4 px-6 py-4 rounded-2xl shadow-2xl text-white",
      "animate-in slide-in-from-bottom fade-in duration-300",
      {
        "bg-gradient-to-r from-emerald-600 to-teal-600": type === "success",
        "bg-gradient-to-r from-red-600 to-rose-600": type === "error",
        "bg-gradient-to-r from-purple-600 to-indigo-600": type === "info",
      }
    )}>
      <p className="font-medium">{message}</p>
      <button onClick={onClose} className="hover:opacity-70 transition">
        <X size={20} />
      </button>
    </div>
  );
};