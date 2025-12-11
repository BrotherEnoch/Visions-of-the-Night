// src/components/symbol/SymbolCard.tsx
import { Card } from "@/components/common/Card";

interface Symbol {
  id: string;
  name: string;
  category: string;
  description: string;
}

interface SymbolCardProps {
  symbol: Symbol;
}

export const SymbolCard = ({ symbol }: SymbolCardProps) => {
  return (
    <Card className="p-6 hover:shadow-purple-500/20 transition cursor-pointer">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-2xl font-bold text-white">{symbol.name}</h3>
        <span className="px-3 py-1 bg-purple-900/30 text-purple-300 text-xs rounded-full">
          {symbol.category}
        </span>
      </div>
      <p className="text-gray-400">{symbol.description}</p>
      <div className="mt-6 text-right">
        <button className="text-purple-400 hover:text-purple-300 text-sm font-medium">
          Learn More →
        </button>
      </div>
    </Card>
  );
};