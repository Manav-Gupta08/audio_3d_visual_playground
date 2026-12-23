import { Canvas } from '@react-three/fiber';
import { Backdrop } from './shared/Backdrop';
import { CameraRig } from './shared/CameraRig';
import { ContextGuard } from './shared/ContextGuard';
import { FrameDriver } from './shared/FrameDriver';
import { LandingTitle } from './shared/LandingTitle';
import { PostEffects } from './shared/PostEffects';
import { ReadySignal } from './shared/ReadySignal';
import { SceneManager } from './shared/SceneManager';

export default function ExperienceViewport() {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.4, 10], fov: 38, near: 0.1, far: 200 }}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
    >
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
