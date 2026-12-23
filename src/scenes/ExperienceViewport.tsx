import { PerformanceMonitor } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useState } from 'react';
import { QUALITY } from '@/config/quality';
import { useSettingsStore } from '@/store/settingsStore';
import { Backdrop } from './shared/Backdrop';
import { CameraRig } from './shared/CameraRig';
import { ContextGuard } from './shared/ContextGuard';
import { FrameDriver } from './shared/FrameDriver';
import { LANDING_FRAMING } from './shared/framing';
import { LandingTitle } from './shared/LandingTitle';
import { PostEffects } from './shared/PostEffects';
import { ReadySignal } from './shared/ReadySignal';
import { SceneManager } from './shared/SceneManager';

const MIN_DPR = 0.75;
/** Resolution moves in steps, because every change reallocates the buffers. */
const DPR_STEP = 0.25;

export default function ExperienceViewport() {
  const { maxDpr } = QUALITY[useSettingsStore((state) => state.quality)];
  // 1 is full resolution for the tier; sustained slow frames lower it.
  const [headroom, setHeadroom] = useState(1);

  const ceiling = Math.min(window.devicePixelRatio, maxDpr);
  const floor = Math.min(MIN_DPR, ceiling);
  const steps = Math.round(((ceiling - floor) * headroom) / DPR_STEP);
  const dpr = Math.min(ceiling, floor + steps * DPR_STEP);

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={dpr}
      camera={{ position: [...LANDING_FRAMING.position], fov: LANDING_FRAMING.fov, far: 260 }}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
    >
      <PerformanceMonitor
        factor={1}
        step={0.25}
        flipflops={4}
        onChange={({ factor }) => setHeadroom(factor)}
      />
      <ContextGuard />
      <FrameDriver />
      <CameraRig />
      <Backdrop />
      <SceneManager />
      <LandingTitle />
      <PostEffects />
      <ReadySignal />
    </Canvas>
  );
}
