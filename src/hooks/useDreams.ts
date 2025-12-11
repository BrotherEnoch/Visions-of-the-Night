// src/hooks/useDreams.ts
import { useState, useEffect } from "react";

export const useDreams = () => {
  const [dreams, setDreams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDreams = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4002/api/dreams");
      const data = await res.json();
      setDreams(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDreams();
  }, []);

  const createDream = async (dream: any) => {
    const res = await fetch("http://localhost:4002/api/dreams", {
      method: "POST",
      body: JSON.stringify(dream),
      headers: { "Content-Type": "application/json" },
    });
    if (res.ok) fetchDreams();
  };

  return { dreams, loading, fetchDreams, createDream };
};