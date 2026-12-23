import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { useExperienceStore } from '@/store/experienceStore';

/** Shaders compile during the first frames, so wait for a few before revealing. */
const WARMUP_FRAMES = 3;

export function ReadySignal() {
  const frames = useRef(0);

  useFrame(() => {
    if (frames.current > WARMUP_FRAMES) return;
    frames.current += 1;
    if (frames.current > WARMUP_FRAMES) useExperienceStore.getState().setSceneReady(true);
  });

  return null;
}
