// history-service/controllers/export.controller.ts
import { Request, Response } from 'express';
import * as pdfService from '../services/pdf.service';

export const exportAsPDF = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { from, to } = req.query;

    const pdfBuffer = await pdfService.generateDreamJournalPDF(
      userId,
      from ? new Date(from as string) : undefined,
      to ? new Date(to as string) : undefined
    );

    res
      .set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="my-dream-journal.pdf"',
      })
      .send(pdfBuffer);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const exportAsJSON = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const history = await HistoryModel.findOne({ user: userId }).lean();

    res
      .set({ 'Content-Disposition': 'attachment; filename="dream-history.json"' })
      .json(history || { entries: [] });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};