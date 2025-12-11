// src/components/interpretation/SymbolHighlight.tsx
import { Card } from "@/components/common/Card";

interface Symbol {
  symbol: string;
  meaning: string;
  biblical?: string;
}

interface SymbolHighlightProps {
  symbols: Symbol[];
}

export const SymbolHighlight = ({ symbols }: SymbolHighlightProps) => {
  if (symbols.length === 0) return null;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {symbols.map((s, i) => (
        <Card key={i} className="p-5 hover:border-purple-500/50 transition">
          <h4 className="text-lg font-semibold text-purple-400 mb-2 capitalized">
            {s.symbol}
          </h4>
          <p className="text-gray-300 text-sm mb-2">{s.meaning}</p>
          {s.biblical && (
            <p className="text-xs text-gray-500 italic">"{s.biblical}"</p>
          )}
        </Card>
      ))}
    </div>
  );
};