// src/components/symbol/SymbolLibrary.tsx
import { SymbolCard } from "./SymbolCard";
import { SymbolSearch } from "./SymbolSearch";
import { useState } from "react";

interface Symbol {
  id: string;
  name: string;
  category: string;
  description: string;
}

const mockSymbols: Symbol[] = [
  { id: "1", name: "Water", category: "Nature", description: "Life, cleansing, Holy Spirit, chaos" },
  { id: "2", name: "Fire", category: "Nature", description: "Presence of God, purification, judgment" },
  { id: "3", name: "Flying", category: "Action", description: "Freedom, spiritual ascent, oversight" },
  { id: "4", name: "House", category: "Structure", description: "Life, family, heart, church" },
];

export const SymbolLibrary = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const filtered = mockSymbols.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        Symbol Library
      </h1>
      <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
        Explore biblical and spiritual meanings behind common dream symbols
      </p>
      <SymbolSearch value={searchTerm} onChange={setSearchTerm} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
        {filtered.map(symbol => (
          <SymbolCard key={symbol.id} symbol={symbol} />
        ))}
      </div>
    </div>
  );
};