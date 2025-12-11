// src/components/history/PatternView.tsx
import { Card } from "@/components/common/Card";

interface Pattern {
  symbol: string;
  frequency: number;
  trend: "increasing" | "stable" | "decreasing";
}

export const PatternView = () => {
  const patterns: Pattern[] = [
    { symbol: "Water", frequency: 12, trend: "increasing" },
    { symbol: "Flying", frequency: 8, trend: "stable" },
    { symbol: "Being Chased", frequency: 5, trend: "decreasing" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Recurring Patterns</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {patterns.map((p) => (
          <Card key={p.symbol} className="p-6">
            <h3 className="text-xl font-semibold text-purple-400 mb-2">{p.symbol}</h3>
            <p className="text-3xl font-bold text-white mb-2">{p.frequency}</p>
            <p className="text-sm text-gray-400">
              Appeared {p.frequency} times — trend: {p.trend}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};