import { useRef } from 'react';
import type { Group } from 'three';
import { useFitScale } from '@/hooks/useFitScale';
import { measureType } from '@/utils/typeGeometry';
import { SculptedType } from './SculptedType';

const DEPTH = 1.9;
const HEADLINE = { text: 'IMMERSIVE', size: 1.1, tracking: 0.1 };
const SUBLINE = { text: '3D AUDIO-VISUAL PLAYGROUND', size: 0.27, tracking: 0.2 };
const WIDTH = Math.max(
  measureType(HEADLINE.text, HEADLINE.size, HEADLINE.tracking),
  measureType(SUBLINE.text, SUBLINE.size, SUBLINE.tracking),
);

/** The project title, set in the scene itself and scaled to fit any window. */
export function LandingTitle() {
  const group = useRef<Group>(null);
  useFitScale(group, { width: WIDTH, depth: DEPTH, share: 0.86 });

  return (
    <group ref={group} position={[0, 1.62, DEPTH]}>
      <SculptedType layer="title" {...HEADLINE} depth={0.26} luminance={0.8} />
      <SculptedType layer="title" {...SUBLINE} depth={0.06} position={[0, -0.82, 0.1]} />
    </group>
  );
}
