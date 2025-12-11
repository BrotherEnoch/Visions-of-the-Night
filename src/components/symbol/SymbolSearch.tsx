// src/components/symbol/SymbolSearch.tsx
"use client";

import { Input } from "@/components/common/Input";

interface SymbolSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export const SymbolSearch = ({ value, onChange }: SymbolSearchProps) => {
  return (
    <div className="max-w-2xl mx-auto">
      <Input
        placeholder="Search symbols... (e.g., water, flying, house)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-lg"
      />
    </div>
  );
};