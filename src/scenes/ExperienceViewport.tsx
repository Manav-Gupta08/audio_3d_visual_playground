import { Canvas } from '@react-three/fiber';
import { useState } from 'react';
import { QUALITY } from '@/config/quality';
import { useExperienceStore } from '@/store/experienceStore';
import { useSettingsStore } from '@/store/settingsStore';
import { AdaptiveResolution } from './shared/AdaptiveResolution';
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

/** Below this, thin lines start to break up. */
const MIN_DPR = 0.75;

export default function ExperienceViewport() {
  const quality = useSettingsStore((state) => state.quality);
  const environment = useExperienceStore((state) => state.environment);
  const { maxDpr } = QUALITY[quality];

  const ceiling = Math.min(window.devicePixelRatio, maxDpr);
  const floor = Math.min(MIN_DPR / ceiling, 1);

  // Remembered per workload, so returning to a scene is smooth from the start.
  const workload = `${quality}/${environment}`;
  const [shares, setShares] = useState<Record<string, number>>({});
  const share = shares[workload] ?? 1;

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={ceiling * share}
      camera={{ position: [...LANDING_FRAMING.position], fov: LANDING_FRAMING.fov, far: 260 }}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
    >
      <AdaptiveResolution
        key={workload}
        share={share}
        floor={floor}
        onChange={(next) => setShares((current) => ({ ...current, [workload]: next }))}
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
