import { RESUME_SYSTEM_PROMPT } from '../data/resumeData';

export interface ChatPayloadMessage {
  role: 'user' | 'assistant';
  content: string;
}

/**
 * Sends messages to the serverless proxy /api/chat.
 * Seamlessly falls back to client-side Gemini API in local dev if /api/chat is not available.
 */
export async function sendChatMessage(messages: ChatPayloadMessage[]): Promise<string> {
  const trimmed = messages.slice(-6);

  // 1. Primary: Try serverless endpoint /api/chat
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages: trimmed }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.content) {
        return data.content;
      }
    }
  } catch (_err) {
    // Serverless proxy unavailable; fall through seamlessly to direct client API
  }

  // 2. Dev Fallback: Direct Gemini API using environment variable
  const clientApiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';

  if (clientApiKey) {
    const CANDIDATE_MODELS = [
      'gemini-flash-lite-latest',
      'gemini-3.5-flash-lite',
      'gemini-3.5-flash',
      'gemini-3.7-flash',
    ];

    for (const model of CANDIDATE_MODELS) {
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${clientApiKey}`;
        const generationConfig: Record<string, any> = {
          temperature: 0.1,
          maxOutputTokens: 1000,
        };

        // Only send thinkingConfig to models that support reasoning configuration
        if (model.includes('3.5-flash') && !model.includes('lite')) {
          generationConfig.thinkingConfig = { thinkingBudget: 0 };
        }

        const payload = {
          systemInstruction: {
            parts: [{ text: RESUME_SYSTEM_PROMPT }],
          },
          contents: trimmed.map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content.slice(0, 500) }],
          })),
          generationConfig,
        };

        const directRes = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (directRes.ok) {
          const directData = await directRes.json();
          const reply = directData.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (reply) return reply;
        }
      } catch (e) {
        // Try next model candidate
        continue;
      }
    }
  }

  // 3. Fallback when API traffic or rate limit occurs
  if (clientApiKey) {
    return (
      "Abhishek Pandey is a B.Tech CSE student at IIIT Vadodara ('28) and Quant Dev & AI Intern at QuantCore. " +
      "He specializes in high-concurrency systems (10,000+ req/s), on-device WebGPU AI, and is a Codeforces Expert & LeetCode Knight."
    );
  }

  return (
    "Note: Running in local preview mode without a configured GEMINI_API_KEY in .env. " +
    "Abhishek Pandey is a B.Tech CSE student at IIIT Vadodara ('28) and Quant Dev & AI Intern at QuantCore. " +
    "He specializes in high-concurrency matching engines, on-device WebGPU AI, and is a Codeforces Expert & LeetCode Knight."
  );
}
