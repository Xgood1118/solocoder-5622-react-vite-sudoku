import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const defaultSettings = {
  theme: 'classic',
  fontSize: 'medium',
  borderThickness: 'medium',
  bigNumbers: false,
  autoNotes: false,
  highlightSameNumber: true,
  highlightRowColBox: true,
  errorLimit: 3,
  hintsPerGame: 3,
  showTimer: true,
  soundEnabled: false
};

export const useSettingsStore = create(
  persist(
    (set) => ({
      ...defaultSettings,
      
      setTheme: (theme) => set({ theme }),
      setFontSize: (fontSize) => set({ fontSize }),
      setBorderThickness: (borderThickness) => set({ borderThickness }),
      setBigNumbers: (bigNumbers) => set({ bigNumbers }),
      setAutoNotes: (autoNotes) => set({ autoNotes }),
      setHighlightSameNumber: (highlightSameNumber) => set({ highlightSameNumber }),
      setHighlightRowColBox: (highlightRowColBox) => set({ highlightRowColBox }),
      setErrorLimit: (errorLimit) => set({ errorLimit }),
      setHintsPerGame: (hintsPerGame) => set({ hintsPerGame }),
      setShowTimer: (showTimer) => set({ showTimer }),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      
      resetSettings: () => set(defaultSettings)
    }),
    {
      name: 'sudoku-settings'
    }
  )
);
