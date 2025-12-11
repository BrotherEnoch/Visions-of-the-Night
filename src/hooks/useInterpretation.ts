// src/hooks/useInterpretation.ts
import { useState } from "react";

export const useInterpretation = (dreamId: string) => {
  const [interpretation, setInterpretation] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchInterpretation = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:4002/api/interpretations/${dreamId}`);
      const data = await res.json();
      setInterpretation(data);
    } catch (err) {
      console.error(err);
    } finally {
      delayLoading(false);
    }
  };

  return { interpretation, loading, fetchInterpretation };
};