import { useEffect } from 'react';
import { resolvePalette } from '@/config/palettes';
import { useExperienceStore } from '@/store/experienceStore';

/** Mirrors the active accent into CSS, where it transitions with the scene. */
export function useAccentColor() {
  const environment = useExperienceStore((state) => state.environment);
  const { accent } = resolvePalette('signature', environment);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accent);
  }, [accent]);
}
