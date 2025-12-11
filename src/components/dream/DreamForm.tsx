// src/components/dream/DreamForm.tsx
"use client";

import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { useState } from "react";
import { VoiceRecorder } from "./VoiceRecorder";
import { ContextForm } from "./ContextForm";

export const DreamForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4002/api/dreams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      if (res.ok) {
        setTitle("");
        setDescription("");
        alert("Dream recorded — interpretation beginning...");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        Record Your Dream
      </h2>
      <form onSubmit={handleSubmit} className="space-y-8">
        <Input
          label="Dream Title (optional)"
          placeholder="A vivid flying dream..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Your Dream</label>
          <textarea
            className="w-full h-64 px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            placeholder="Describe everything you remember... colors, emotions, symbols, people..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <VoiceRecorder />
        <ContextForm />
        <div className="flex justify-center">
          <Button type="submit" loading={loading} size="lg">
            Interpret This Dream
          </Button>
        </div>
      </form>
    </div>
  );
};