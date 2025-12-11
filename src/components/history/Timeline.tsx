// src/components/history/Timeline.tsx
import { format } from "date-fns";

interface Dream {
  id: string;
  title?: string;
  createdAt: string;
}

interface TimelineProps {
  dreams: Dream[];
}

export const Timeline = ({ dreams }: TimelineProps) => {
  if (dreams.length === 0) {
    return <p className="text-center text-gray-500">No dreams yet...</p>;
  }

  return (
    <div className="space-y-8">
      {dreams.map((dream, i) => (
        <div key={dream.id} className="flex gap-6">
          <div className="flex flex-col items-center">
            <div className="w-4 h-4 rounded-full bg-purple-500" />
            {i < dreams.length - 1 && <div className="w-0.5 h-full bg-gray-800 mt-2" />}
          </div>
          <div className="flex-1 pb-8">
            <p className="text-sm text-gray-500 mb-1">
              {format(new Date(dream.createdAt), "PPP 'at' p")}
            </p>
            <h3 className="text-xl font-semibold text-white">
              {dream.title || "Untitled Dream"}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
};