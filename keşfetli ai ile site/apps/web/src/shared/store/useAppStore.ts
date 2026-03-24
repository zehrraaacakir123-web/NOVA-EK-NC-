import { create } from 'zustand';

/**
 * GLOBAL UI STATE (Zustand)
 * "Milyonlarca Paneli Kaos Olmadan Yönet" kuralını işletir.
 * Apple UX felsefesinde kullanıcı her an neyin açık olduğunu hissetmeli, state çakışmamalı.
 */
interface AppUIState {
  isAiCoachOpen: boolean;
  activePanelUrl: string | null;  // Sağda açılan yarım pencere routeları (Örn: /context/123)
  theme: 'dark' | 'light' | 'system';
  
  toggleAiCoach: () => void;
  openSidePanel: (url: string) => void;
  closeSidePanel: () => void;
  setTheme: (t: 'dark'|'light'|'system') => void;
}

export const useAppStore = create<AppUIState>((set) => ({
  isAiCoachOpen: false,
  activePanelUrl: null,
  theme: 'system',

  toggleAiCoach: () => set((state) => {
    // Coach açılırken sağ panel varsa kapatılmaz, akıllı pencere yönetimi
    return { isAiCoachOpen: !state.isAiCoachOpen };
  }),
  openSidePanel: (url) => set({ activePanelUrl: url }),
  closeSidePanel: () => set({ activePanelUrl: null }),
  setTheme: (theme) => set({ theme }),
}));
