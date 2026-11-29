import { create } from 'zustand';
import { sendChatMessage } from '../services/chatService';
import { playSound } from '../lib/utils';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface ChatStore {
  isOpen: boolean;
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  openChat: () => void;
  closeChat: () => void;
  toggleChat: () => void;
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearChat: () => void;
  sendQuery: (query: string) => Promise<void>;
}

export const STARTER_QUESTIONS = [
  'What is your core tech stack?',
  'Tell me about your recent internships',
  'Walk me through your top projects',
  'What are your competitive programming ranks?',
];

const INITIAL_GREETING: ChatMessage = {
  id: 'greeting',
  role: 'assistant',
  content:
    "Hello! I am Abhishek Pandey's verified AI Resume Assistant. Ask me anything about his technical internships, distributed systems projects, competitive programming ratings, or engineering stack.",
  timestamp: Date.now(),
};

export const useChatStore = create<ChatStore>((set) => ({
  isOpen: false,
  messages: [INITIAL_GREETING],
  isLoading: false,
  error: null,
  openChat: () => set({ isOpen: true, error: null }),
  closeChat: () => set({ isOpen: false }),
  toggleChat: () => set((state) => ({ isOpen: !state.isOpen, error: null })),
  addMessage: (msg) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...msg,
          id: Math.random().toString(36).substring(2, 9),
          timestamp: Date.now(),
        },
      ],
    })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  clearChat: () => set({ messages: [INITIAL_GREETING], error: null }),
  sendQuery: async (queryText: string) => {
    const q = queryText.trim();
    if (!q) return;
    if (q.length > 500) {
      set({ isOpen: true, error: 'Message exceeds the 500 character limit.' });
      return;
    }

    try {
      playSound('click');
    } catch (_) {}

    const userMsg: ChatMessage = {
      id: Math.random().toString(36).substring(2, 9),
      role: 'user',
      content: q,
      timestamp: Date.now(),
    };

    set((state) => ({
      isOpen: true,
      error: null,
      isLoading: true,
      messages: [...state.messages, userMsg],
    }));

    try {
      const state = useChatStore.getState();
      const trimmed = state.messages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const reply = await sendChatMessage(trimmed);

      try {
        playSound('success');
      } catch (_) {}

      set((s) => ({
        isLoading: false,
        messages: [
          ...s.messages,
          {
            id: Math.random().toString(36).substring(2, 9),
            role: 'assistant',
            content: reply,
            timestamp: Date.now(),
          },
        ],
      }));
    } catch (err: any) {
      set({
        isLoading: false,
        error: err?.message || 'Failed to retrieve answer from AI service.',
      });
    }
  },
}));
