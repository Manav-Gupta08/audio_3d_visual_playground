import { useFrame } from '@react-three/fiber';
import { fulfilCapture } from './capture';

/** The effect composer renders at priority 1, so this runs just after it. */
const AFTER_RENDER = 2;

export function CaptureTarget() {
  useFrame(({ gl }) => fulfilCapture(gl.domElement), AFTER_RENDER);
  return null;
}
