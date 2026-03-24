import { create } from 'zustand';

interface LearningState {
  score: number;
  weakTopics: string[];
  activeIntervention: 'quiz' | 'hint' | 'none';
  showChat: boolean;
  addScore: (points: number) => void;
  registerWeakness: (topic: string) => void;
  triggerIntervention: (type: 'quiz' | 'hint') => void;
  closeIntervention: () => void;
  toggleChat: () => void;
}

export const useLearningStore = create<LearningState>((set) => ({
  score: 0,
  weakTopics: [],
  activeIntervention: 'none',
  showChat: false,
  addScore: (points) => set((state) => ({ score: state.score + points })),
  registerWeakness: (topic) => set((state) => ({ 
    weakTopics: state.weakTopics.includes(topic) ? state.weakTopics : [...state.weakTopics, topic]
  })),
  triggerIntervention: (type) => set({ activeIntervention: type }),
  closeIntervention: () => set({ activeIntervention: 'none' }),
  toggleChat: () => set((state) => ({ showChat: !state.showChat })),
}));
