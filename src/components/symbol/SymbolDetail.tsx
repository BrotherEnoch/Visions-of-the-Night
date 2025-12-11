// src/components/symbol/SymbolDetail.tsx
import { Card } from "@/components/common/Card";

interface SymbolDetailProps {
  symbol: {
    name: string;
    biblical: string;
    psychological: string;
    cultural: string;
    scriptures: { verse: string; text: string }[];
  };
}

export const SymbolDetail = ({ symbol }: SymbolDetailProps) => {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        {symbol.name}
      </h1>
      
      <Card className="p-8">
        <h2 className="text-2xl font-bold mb-4 text-purple-400">Biblical Meaning</h2>
        <p className="text-gray-300 text-lg leading-relaxed">{symbol.biblical}</p>
      </Card>

      <Card className="p-8">
        <h2 className="text-2xl font-bold mb-4 text-purple-400">Psychological Meaning</h2>
        <p className="text-gray-300 text-lg leading-relaxed">{symbol.psychological}</p>
      </Card>

      <Card className="p-8">
        <h2 className="text-2xl font-bold mb-4 text-purple-400">Cultural Context</h2>
        <p className="text-gray-300 text-lg leading-relaxed">{symbol.cultural}</p>
      </Card>

      {symbol.scriptures.length > 0 && (
        <div>
          <h2 className="text-3xl font-bold mb-6">Scripture References</h2>
          <div className="space-y-6">
            {symbol.scriptures.map((ref, i) => (
              <Card key={i} className="p-6 bg-gradient-to-br from-purple-900/20 to-indigo-900/20">
                <h4 className="text-xl font-bold text-purple-300 mb-3">{ref.verse}</h4>
                <p className="text-lg italic text-gray-200">"{ref.text}"</p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};