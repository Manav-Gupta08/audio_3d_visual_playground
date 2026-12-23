import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_SETTINGS, sanitizeSettings, type VisualSettings } from '@/config/settings';

interface SettingsState extends VisualSettings {
  update: (change: Partial<VisualSettings>) => void;
  reset: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      update: (change) => set(change),
      reset: () => set(DEFAULT_SETTINGS),
    }),
    {
      name: 'playground-settings',
      partialize: (state) => sanitizeSettings(state),
      merge: (stored, current) => ({ ...current, ...sanitizeSettings(stored) }),
    },
  ),
);
