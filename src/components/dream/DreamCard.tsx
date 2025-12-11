// src/components/dream/DreamCard.tsx
import { Card } from "@/components/common/Card";
import { format } from "date-fns";

interface DreamCardProps {
  dream: {
    id: string;
    title?: string;
    description: string;
    createdAt: string;
    status: string;
  };
  onClick: () => void;
}

export const DreamCard = ({ dream, onClick }: DreamCardProps) => {
  return (
    <Card className="p-6 cursor-pointer hover:shadow-purple-500/20" onClick={onClick}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-white">
          {dream.title || "Untitled Dream"}
        </h3>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          dream.status === "interpreted" ? "bg-green-900/50 text-green-300" :
          dream.status === "processing" ? "bg-yellow-900/50 text-yellow-300" :
          "bg-gray-800 text-gray-400"
        }`}>
          {dream.status}
        </span>
      </div>
      <p className="text-gray-400 line-clamp-3 mb-4">
        {dream.description}
      </p>
      <p className="text-sm text-gray-500">
        {format(new Date(dream.createdAt), "PPP 'at' p")}
      </p>
    </Card>
  );
};