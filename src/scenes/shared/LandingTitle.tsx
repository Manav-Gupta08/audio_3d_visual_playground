import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { PerspectiveCamera, type Group } from 'three';
import { damp } from '@/utils/math';
import { measureType } from '@/utils/typeGeometry';
import { frame } from './frame';
import { presence } from './presence';
import { SculptedType } from './SculptedType';

const DEPTH = 1.9;
const HEADLINE = { text: 'IMMERSIVE', size: 1.1, tracking: 0.1 };
const SUBLINE = { text: '3D AUDIO-VISUAL PLAYGROUND', size: 0.27, tracking: 0.2 };
const LINE_WIDTH = Math.max(
  measureType(HEADLINE.text, HEADLINE.size, HEADLINE.tracking),
  measureType(SUBLINE.text, SUBLINE.size, SUBLINE.tracking),
);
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
    const scale = Math.min(1, (visibleWidth * VIEWPORT_SHARE) / LINE_WIDTH);
    fitted.current = fitted.current === 0 ? scale : damp(fitted.current, scale, 6, frame.delta);
    group.current.scale.setScalar(fitted.current);
  });

  return (
    <group ref={group} position={[0, 1.62, DEPTH]}>
      <SculptedType layer="title" {...HEADLINE} depth={0.26} luminance={0.8} />
      <SculptedType layer="title" {...SUBLINE} depth={0.06} position={[0, -0.82, 0.1]} />
    </group>
  );
}
