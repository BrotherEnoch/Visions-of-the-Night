// src/components/dream/ContextForm.tsx
"use client";

import { Input } from "@/components/common/Input";
import { useState } from "react";

export const ContextForm = () => {
  const [emotions, setEmotions] = useState("");
  const [lifeContext, setLifeContext] = useState("");

  return (
    <div className="space-y-6 border-t border-gray-800 pt-8">
      <p className="text-sm text-gray-400">Optional: Add context for deeper interpretation</p>
      <Input
        label="Emotions felt in the dream"
        placeholder="Fear, joy, confusion, peace..."
        value={emotions}
        onChange={(e) => setEmotions(e.target.value)}
      />
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Current life situation (stress, change, prayer...)
        </label>
        <textarea
          className="w-full h-32 px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          placeholder="What's been happening in your waking life?"
          value={lifeContext}
          onChange={(e) => setLifeContext(e.target.value)}
        />
      </div>
    </div>
  );
};