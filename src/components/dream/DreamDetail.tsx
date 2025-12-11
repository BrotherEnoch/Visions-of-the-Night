// src/components/dream/DreamDetail.tsx
import { Card } from "@/components/common/Card";
import { format } from "date-fns";

interface DreamDetailProps {
  dream: {
    id: string;
    title?: string;
    description: string;
    dreamDate?: string;
    createdAt: string;
    emotions?: string[];
    tags?: string[];
  };
}

export const DreamDetail = ({ dream }: DreamDetailProps) => {
  return (
    <Card className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">
          {dream.title || "Untitled Dream"}
        </h1>
        <p className="text-gray-500">
          Recorded {format(new Date(dream.createdAt), "PPP 'at' p")}
          {dream.dreamDate && ` — Dreamed on ${format(new Date(dream.dreamDate), "PPP")}`}
        </p>
      </div>
      <div className="prose prose-invert max-w-none">
        <p className="text-lg leading-relaxed whitespace-pre-wrap text-gray-300">
          {dream.description}
        </p>
      </div>
      {(dream.emotions || dream.tags) && (
        <div className="mt-8 flex flex-wrap gap-4">
          {dream.emotions && (
            <div>
              <p className="text-sm text-gray-500 mb-2">Emotions</p>
              <div className="flex flex-wrap gap-2">
                {dream.emotions.map((e) => (
                  <span key={e} className="px-3 py-1 bg-purple-900/30 rounded-full text-purple-300 text-sm">
                    {e}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};