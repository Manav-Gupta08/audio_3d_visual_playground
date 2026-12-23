import { PerformanceMonitor } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useState } from 'react';
import { QUALITY } from '@/config/quality';
import { useExperienceStore } from '@/store/experienceStore';
import { useSettingsStore } from '@/store/settingsStore';
import { Backdrop } from './shared/Backdrop';
import { CameraRig } from './shared/CameraRig';
import { CaptureTarget } from './shared/CaptureTarget';
import { ContextGuard } from './shared/ContextGuard';
import { FrameDriver } from './shared/FrameDriver';
import { LANDING_FRAMING } from './shared/framing';
import { LandingTitle } from './shared/LandingTitle';
import { PostEffects } from './shared/PostEffects';
import { ReadySignal } from './shared/ReadySignal';
import { SceneManager } from './shared/SceneManager';
import { ViewportGestures } from './shared/ViewportGestures';

const MIN_DPR = 0.75;
/** Resolution moves in steps, because every change reallocates the buffers. */
const DPR_STEP = 0.25;

export default function ExperienceViewport() {
  const quality = useSettingsStore((state) => state.quality);
  const environment = useExperienceStore((state) => state.environment);
  const { maxDpr } = QUALITY[quality];

  // 1 is full resolution for the tier. Sustained slow frames lower it, and it
  // only recovers when the workload changes, so resolution never oscillates.
  const workload = `${quality}/${environment}`;
  const [headroom, setHeadroom] = useState({ workload, value: 1 });
  if (headroom.workload !== workload) setHeadroom({ workload, value: 1 });

  const ceiling = Math.min(window.devicePixelRatio, maxDpr);
  const floor = Math.min(MIN_DPR, ceiling);
  const steps = Math.round(((ceiling - floor) * headroom.value) / DPR_STEP);
  const dpr = Math.min(ceiling, floor + steps * DPR_STEP);

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={dpr}
      camera={{ position: [...LANDING_FRAMING.position], fov: LANDING_FRAMING.fov, far: 260 }}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
    >
      <PerformanceMonitor
        key={workload}
        onDecline={() =>
          setHeadroom((current) => ({ ...current, value: Math.max(0, current.value - 0.25) }))
        }
      />
      <ContextGuard />
      <FrameDriver />
      <ViewportGestures />
      <CameraRig />
      <Backdrop />
      <SceneManager />
      <LandingTitle />
      <PostEffects />
      <CaptureTarget />
      <ReadySignal />
    </Canvas>
  );
}
