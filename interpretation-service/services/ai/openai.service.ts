// interpretation-service/services/ai/openai.service.ts
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export class OpenAIService {
  static async complete(prompt: string, temperature = 0.7) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'system', content: prompt }],
      temperature,
      max_tokens: 1500,
    });
    return response.choices[0].message.content;
  }
}