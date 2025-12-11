// src/components/auth/ProtectedRoute.tsx
"use client";

import { useEffect, useState } from "react";
import { Loader } from "@/components/common/Loader";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // Simple check — replace with real auth later
    const token = localStorage.getItem("token");
    if (token) {
      setAuthorized(true);
    } else {
      window.location.href = "/auth/login";
    }
    setLoading(false);
  }, []);

  if (loading) return <Loader text="Opening the veil..." />;

  return authorized ? <>{children}</> : null;
};