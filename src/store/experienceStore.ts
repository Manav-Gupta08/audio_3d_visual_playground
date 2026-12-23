import { create } from 'zustand';
import type { EnvironmentId } from '@/config/environments';

export type Phase = 'landing' | 'experience';

interface ExperienceState {
  phase: Phase;
  environment: EnvironmentId;
  settingsOpen: boolean;
  /** True once the canvas has drawn its first complete frames. */
  sceneReady: boolean;
  contextLost: boolean;
  enter: () => void;
  setEnvironment: (environment: EnvironmentId) => void;
  setSettingsOpen: (open: boolean) => void;
  setSceneReady: (ready: boolean) => void;
  setContextLost: (lost: boolean) => void;
}

/** Discrete interface state only. Per-frame values live in mutable signals. */
export const useExperienceStore = create<ExperienceState>()((set) => ({
  phase: 'landing',
  environment: 'void',
  settingsOpen: false,
  sceneReady: false,
  contextLost: false,
  enter: () => set({ phase: 'experience' }),
  setEnvironment: (environment) => set({ environment }),
  setSettingsOpen: (settingsOpen) => set({ settingsOpen }),
  setSceneReady: (sceneReady) => set({ sceneReady }),
  setContextLost: (contextLost) => set({ contextLost }),
}));
