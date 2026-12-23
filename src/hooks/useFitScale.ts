import { useFrame } from '@react-three/fiber';
import { useRef, type RefObject } from 'react';
import { PerspectiveCamera, type Object3D } from 'three';
import { frame } from '@/scenes/shared/frame';
import { damp } from '@/utils/math';

interface FitOptions {
  /** Width of the object at scale 1, in world units. */
  width: number;
  /** Position of the object along the viewing axis. */
  depth: number;
  /** Share of the visible width the object may occupy. */
  share: number;
  onScale?: (object: Object3D, scale: number) => void;
}

/** Shrinks an object, never enlarging it, so it always fits across the window. */
export function useFitScale(
  target: RefObject<Object3D | null>,
  { width, depth, share, onScale }: FitOptions,
) {
  const current = useRef(0);

  useFrame(({ camera }) => {
    if (!target.current || !(camera instanceof PerspectiveCamera)) return;
    const distance = camera.position.length() - depth;
    const visible = 2 * distance * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect;
    const scale = Math.min(1, (visible * share) / width);
    current.current = current.current === 0 ? scale : damp(current.current, scale, 6, frame.delta);
    target.current.scale.setScalar(current.current);
    onScale?.(target.current, current.current);
  });
}
