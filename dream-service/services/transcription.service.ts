// dream-service/services/transcription.service.ts
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const transcribeAudio = async (audioUrl: string): Promise<string> => {
  const response = await openai.audio.transcriptions.create({
    file: await fetch(audioUrl).then(r => r.blob()),
    model: 'whisper-1',
    language: 'en',
    response_format: 'text',
  });

  return response as unknown as string;
};