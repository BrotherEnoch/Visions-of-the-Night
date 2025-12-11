// history-service/services/pdf.service.ts
import PDFDocument from 'pdfkit';
import { HistoryModel } from '../models/History.model';

export const generateDreamJournalPDF = async (
  userId: string,
  from?: Date,
  to?: Date
): Promise<Buffer> => {
  const history = await HistoryModel.findOne({ user: userId });
  if (!history) throw new Error('No dreams found');

  const doc = new PDFDocument({ margin: 50 });
  const chunks: Buffer[] = [];

  doc.on('data', chunk => chunks.push(chunk));
  doc.on('end', () => {});

  doc.fontSize(24).text('My Dream Journal', { align: 'center' });
  doc.moveDown();

  const entries = history.entries
    .filter(e => {
      const date = e.dreamDate || e.createdAt;
      return (!from || date >= from) && (!to || date <= to);
    })
    .sort((a, b) => (b.dreamDate || b.createdAt).getTime() - (a.dreamDate || a.createdAt).getTime());

  for (const entry of entries) {
    const date = (entry.dreamDate || entry.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    doc.fontSize(16).text(date, { underline: true });
    doc.fontSize(18).text(entry.title, { bold: true });
    doc.moveDown(0.5);
    doc.fontSize(12).text(entry.description.replace(/\n/g, '\n\n'), { align: 'justify' });
    doc.moveDown(2);
  }

  doc.end();

  return new Promise<Buffer>((resolve) => {
    doc.on('end', () => resolve(Buffer.concat(chunks)));
  });
};