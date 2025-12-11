// interpretation-service/services/ai/claude.service.ts
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export class ClaudeService {
  static async complete(prompt: string) {
    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 1500,
      temperature: 0.7,
      system: "You are a wise, gentle biblical dream interpreter...",
      messages: [{ role: 'user', content: prompt }],
    });
    return response.content[0].text;
  }
}