import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { PerspectiveCamera, type Group } from 'three';
import { damp } from '@/utils/math';
import { frame } from './frame';
import { presence } from './presence';
import { SculptedType } from './SculptedType';

const DEPTH = 1.9;
/** Width of the longest line at scale 1, in world units. */
const LINE_WIDTH = 8.6;
const VIEWPORT_SHARE = 0.86;

/** The project title, set in the scene itself and scaled to fit any window. */
export function LandingTitle() {
  const group = useRef<Group>(null);
  const fitted = useRef(0);

  useFrame(({ camera }) => {
    if (!group.current || !(camera instanceof PerspectiveCamera)) return;
    group.current.visible = presence.title.value > 0;
    if (!group.current.visible) return;

    const distance = camera.position.length() - DEPTH;
    const visibleWidth = 2 * distance * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect;
    const scale = Math.min(1.1, (visibleWidth * VIEWPORT_SHARE) / LINE_WIDTH);
    fitted.current = fitted.current === 0 ? scale : damp(fitted.current, scale, 6, frame.delta);
    group.current.scale.setScalar(fitted.current);
  });

  return (
    <group ref={group} position={[0, 0.75, DEPTH]}>
      <SculptedType layer="title" text="IMMERSIVE" size={1.35} depth={0.32} tracking={0.09} />
      <SculptedType
        layer="title"
        text="3D AUDIO-VISUAL PLAYGROUND"
        size={0.34}
        depth={0.08}
        tracking={0.17}
        position={[0, -1.05, 0.1]}
      />
    </group>
  );
}
