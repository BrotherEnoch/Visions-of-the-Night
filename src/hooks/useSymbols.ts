// src/hooks/useSymbols.ts
import { useState, useEffect } from "react";

export const useSymbols = () => {
  const [symbols, setSymbols] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSymbols = async () => {
      try {
        const res = await fetch("http://localhost:4002/api/symbols");
        const data = await res.json();
        setSymbols(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSymbols();
  }, []);

  return { symbols, loading };
};