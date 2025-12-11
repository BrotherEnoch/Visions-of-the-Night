// src/components/dream/DreamList.tsx
import { DreamCard } from "./DreamCard";

interface Dream {
  id: string;
  title?: string;
  description: string;
  createdAt: string;
  status: string;
}

interface DreamListProps {
  dreams: Dream[];
  onDreamClick: (dream: Dream) => void;
}

export const DreamList = ({ dreams, onDreamClick }: DreamListProps) => {
  if (dreams.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">No dreams recorded yet...</p>
        <p className="text-gray-600 mt-2">When you dream, the night will remember.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {dreams.map((dream) => (
        <DreamCard key={dream.id} dream={dream} onClick={() => onDreamClick(dream)} />
      ))}
    </div>
  );
};