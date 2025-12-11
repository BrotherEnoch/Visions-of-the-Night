// src/components/interpretation/AnalysisView.tsx
import { InterpretationCard } from "./InterpretationCard";
import { SymbolHighlight } from "./SymbolHighlight";
import { BiblicalReference } from "./BiblicalReference";
import { BookOpen, Heart, AlertCircle } from "lucide-react";

export const AnalysisView = () => {
  // Mock data — replace with real API response
  const mockInterpretation = {
    literal: "You were literally flying over mountains — a dream of freedom and perspective.",
    symbolic: "Flying represents spiritual ascension and overcoming obstacles.",
    prophetic: "God may be calling you to rise above your circumstances.",
    symbols: [
      { symbol: "flying", meaning: "Freedom, transcendence, spiritual elevation", biblical: "Isaiah 40:31" },
      { symbol: "mountains", meaning: "Obstacles, kingdoms, or places of revelation" },
    ],
    references: [
      {
        verse: "Isaiah 40:31",
        text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles...",
        explanation: "Your dream of flying reflects God's promise of renewed strength and elevation."
      }
    ]
  };

  return (
    <div className="space-y-12">
      <InterpretationCard title="Literal Meaning" icon={<BookOpen />}>
        <p>{mockInterpretation.literal}</p>
      </InterpretationCard>

      <InterpretationCard title="Symbolic Meaning" icon={<Heart />}>
        <p>{mockInterpretation.symbolic}</p>
      </InterpretationCard>

      <InterpretationCard title="Prophetic Insight" icon={<AlertCircle />}>
        <p>{mockInterpretation.prophetic}</p>
      </InterpretationCard>

      <div>
        <h3 className="text-2xl font-bold mb-6">Key Symbols</h3>
        <SymbolHighlight symbols={mockInterpretation.symbols} />
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-6">Biblical References</h3>
        <BiblicalReference references={mockInterpretation.references} />
      </div>
    </div>
  );
};