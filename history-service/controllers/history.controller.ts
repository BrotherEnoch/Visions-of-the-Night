// history-service/controllers/history.controller.ts
import { Request, Response } from 'express';
import { HistoryModel } from '../models/History.model';
import { PatternModel } from '../models/Pattern.model';
import { AnalyticsModel } from '../models/Analytics.model';
import * as timelineService from '../services/timeline.service';
import * as statisticsService from '../services/statistics.service';

export const addDream = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const entry = req.body;

    const history = await HistoryModel.findOneAndUpdate(
      { user: userId },
      {
        $push: { entries: { $each: [entry], $position: 0 } },
        $inc: { totalDreams: 1 },
        $set: { lastDreamDate: entry.dreamDate || new Date() },
      },
      { upsert: true, new: true }
    );

    // Trigger background analysis
    statisticsService.updateUserStats(userId);
    timelineService.rebuildTimeline(userId);

    res.status(201).json(history.entries[0]);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getHistory = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { page = 1, limit = 20, emotion, symbol } = req.query;

    const history = await HistoryModel.findOne({ user: userId });
    if (!history) return res.json({ entries: [], total: 0 });

    let entries = history.entries.reverse();

    if (emotion) entries = entries.filter(e => e.emotions.includes(emotion as string));
    if (symbol) entries = entries.filter(e => e.symbols.includes(symbol as string));

    const paginated = entries.slice((+page - 1) * +limit, +page * +limit);

    res.json({
      entries: paginated,
      total: entries.length,
      page: +page,
      pages: Math.ceil(entries.length / +limit),
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};