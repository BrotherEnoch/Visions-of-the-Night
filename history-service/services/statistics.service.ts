// history-service/services/statistics.service.ts
import { HistoryModel } from '../models/History.model';
import { AnalyticsModel } from '../models/Analytics.model';

export const updateUserStats = async (userId: string) => {
  const history = await HistoryModel.findOne({ user: userId });
  if (!history) return;

  const entries = history.entries;
  const sorted = entries.sort((a, b) => (b.dreamDate || b.createdAt).getTime() - (a.dreamDate || a.createdAt).getTime());

  await AnalyticsModel.findOneAndUpdate(
    { user: userId },
    {
      totalDreams: entries.length,
      lucidCount: entries.filter(e => e.isLucid).length,
      nightmareCount: entries.filter(e => e.isNightmare).length,
      lastEntryDate: sorted[0]?.dreamDate || sorted[0]?.createdAt,
      monthlyCounts: generateMonthlyCounts(entries),
    },
    { upsert: true }
  );
};

const generateMonthlyCounts = (entries: any[]) => {
  const counts = Array(12).fill(0);
  const now = new Date();

  entries.forEach(entry => {
    const date = entry.dreamDate || entry.createdAt;
    const monthsAgo = (now.getFullYear() - date.getFullYear()) * 12 + (now.getMonth() - date.getMonth());
    if (monthsAgo >= 0 && monthsAgo < 12) {
      counts[11 - monthsAgo]++;
    }
  });

  return counts;
};