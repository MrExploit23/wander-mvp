import { create } from 'zustand';

export type ThemeMode = 'system' | 'light' | 'dark';
export type Language = 'pt' | 'en';

interface PreferencesState {
  themeMode: ThemeMode;
  language: Language;
  // sessão fictícia do protótipo — sem autenticação real
  signedIn: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  setLanguage: (language: Language) => void;
  setSignedIn: (signedIn: boolean) => void;
}

export const usePreferences = create<PreferencesState>((set) => ({
  themeMode: 'system',
  language: 'pt',
  signedIn: false,
  setThemeMode: (themeMode) => set({ themeMode }),
  setLanguage: (language) => set({ language }),
  setSignedIn: (signedIn) => set({ signedIn }),
}));
