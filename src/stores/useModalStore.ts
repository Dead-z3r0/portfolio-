import { create } from 'zustand';
import { Project } from '../data/content';

interface ModalStore {
  activeProject: Project | null;
  openProject: (project: Project) => void;
  closeProject: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  activeProject: null,
  openProject: (project) => set({ activeProject: project }),
  closeProject: () => set({ activeProject: null }),
}));
