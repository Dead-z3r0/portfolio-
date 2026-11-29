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
      return (
        data.content ||
        "I can only answer questions about Abhishek Pandey's professional background, projects, and skills."
      );
    }

    // If endpoint returned 404 (local Vite dev without serverless runner), proceed to fallback
    if (res.status !== 404 && res.status !== 502) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `Server responded with status ${res.status}`);
    }
  } catch (err: any) {
    // If it was a network error / 404 in dev, try dev fallback
    if (!err.message?.includes('404') && !err.message?.includes('Failed to fetch')) {
      throw err;
    }
  }

  // 2. Dev Fallback: Direct Gemini API using environment variable
  const clientApiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';

  if (clientApiKey) {
    const CANDIDATE_MODELS = ['gemini-3.5-flash', 'gemini-3.7-flash', 'gemini-flash-lite-latest'];

    for (const model of CANDIDATE_MODELS) {
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${clientApiKey}`;
        const payload = {
          systemInstruction: {
            parts: [{ text: RESUME_SYSTEM_PROMPT }],
          },
          contents: trimmed.map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content.slice(0, 500) }],
          })),
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 1000,
            thinkingConfig: {
              thinkingBudget: 0,
            },
          },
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

  // 3. Informative Mock Fallback when running locally without an active Gemini key
  return (
    "Note: Running in local preview mode without a configured GEMINI_API_KEY in .env. " +
    "Abhishek Pandey is a B.Tech CSE student at IIIT Vadodara ('28) and Quant Dev & AI Intern at QuantCore. " +
    "He specializes in high-concurrency matching engines, on-device WebGPU AI, and is a Codeforces Expert & LeetCode Knight."
  );
}
