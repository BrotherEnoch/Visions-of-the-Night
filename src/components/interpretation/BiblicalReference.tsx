// src/components/interpretation/BiblicalReference.tsx
import { Card } from "@/components/common/Card";

interface Reference {
  verse: string;
  text: string;
  explanation: string;
}

interface BiblicalReferenceProps {
  references: Reference[];
}

export const BiblicalReference = ({ references }: BiblicalReferenceProps) => {
  if (references.length === 0) return null;

  return (
    <div className="space-y-6">
      {references.map((ref, i) => (
        <Card key={i} className="p-6 bg-gradient-to-br from-purple-900/20 to-indigo-900/20 border-purple-700/50">
          <h4 className="text-xl font-bold text-purple-300 mb-3">{ref.verse}</h4>
          <p className="text-lg italic text-gray-200 mb-4">"{ref.text}"</p>
          <p className="text-gray-300">{ref.explanation}</p>
        </Card>
      ))}
    </div>
  );
};