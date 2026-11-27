import { create } from 'zustand';

export type CursorType = 'default' | 'hover' | 'view' | 'magnify' | 'crow' | 'drag';

interface CursorStore {
  cursorType: CursorType;
  cursorText: string;
  setCursorType: (type: CursorType, text?: string) => void;
  resetCursor: () => void;
}

export const useCursorStore = create<CursorStore>((set) => ({
  cursorType: 'default',
  cursorText: '',
  setCursorType: (cursorType, cursorText = '') => set({ cursorType, cursorText }),
  resetCursor: () => set({ cursorType: 'default', cursorText: '' }),
}));
