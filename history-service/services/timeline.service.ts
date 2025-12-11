// history-service/services/timeline.service.ts
import { HistoryModel } from '../models/History.model';
import { PatternModel } from '../models/Pattern.model';

export const rebuildTimeline = async (userId: string) => {
  const history = await HistoryModel.findOne({ user: userId });
  if (!history || history.entries.length === 0) return;

  const symbolMap = new Map<string, any>();

  history.entries.forEach(entry => {
    entry.symbols.forEach(symbol => {
      const existing = symbolMap.get(symbol) || {
        symbol,
        frequency: 0,
        occurrences: [],
        firstSeen: entry.dreamDate || entry.createdAt,
        lastSeen: entry.dreamDate || entry.createdAt,
      };

      existing.frequency++;
      existing.occurrences.push(entry.dreamDate || entry.createdAt);
      existing.lastSeen = entry.dreamDate || entry.createdAt;

      symbolMap.set(symbol, existing);
    });
  });

  const symbols = Array.from(symbolMap.values())
    .sort((a, b) => b.frequency - a.frequency)
    .slice(0, 20);

  await PatternModel.findOneAndUpdate(
    { user: userId },
    {
      symbols,
      analyzedAt: new Date(),
    },
    { upsert: true }
  );
};