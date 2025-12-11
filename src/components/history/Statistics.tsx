// src/components/history/Statistics.tsx
import { Card } from "@/components/common/Card";

export const Statistics = () => {
  const stats = {
    totalDreams: 47,
    lucidCount: 8,
    nightmares: 5,
    streak: 12,
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card className="p-6 text-center">
        <p className="text-gray-400 text-sm">Total Dreams</p>
        <p className="text-4xl font-bold text-white mt-2">{stats.totalDreams}</p>
      </Card>
      <Card className="p-6 text-center">
        <p className="text-gray-400 text-sm">Lucid Dreams</p>
        <p className="text-4xl font-bold text-green-400 mt-2">{stats.lucidCount}</p>
      </Card>
      <Card className="p-6 text-center">
        <p className="text-gray-400 text-sm">Nightmares</p>
        <p className="text-4xl font-bold text-red-400 mt-2">{stats.nightmares}</p>
      </Card>
      <Card className="p-6 text-center">
        <p className="text-gray-400 text-sm">Current Streak</p>
        <p className="text-4xl font-bold text-purple-400 mt-2">{stats.streak} days</p>
      </Card>
    </div>
  );
};