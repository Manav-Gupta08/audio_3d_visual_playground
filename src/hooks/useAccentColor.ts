import { useEffect } from 'react';
import { resolvePalette } from '@/config/palettes';
import { useExperienceStore } from '@/store/experienceStore';
import { useSettingsStore } from '@/store/settingsStore';

/** Mirrors the active accent into CSS, where it transitions with the scene. */
export function useAccentColor() {
  const environment = useExperienceStore((state) => state.environment);
  const palette = useSettingsStore((state) => state.palette);
  const { accent } = resolvePalette(palette, environment);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accent);
  }, [accent]);
}
