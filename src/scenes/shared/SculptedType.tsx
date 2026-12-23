import { useFrame, type ThreeElements } from '@react-three/fiber';
import { useRef } from 'react';
import type { Mesh } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import studio from '@/shaders/studio.glsl?raw';
import fragmentShader from '@/shaders/type.frag.glsl?raw';
import vertexShader from '@/shaders/type.vert.glsl?raw';
import { createTypeGeometry } from '@/utils/typeGeometry';
import { createMaterial } from './createMaterial';
import { presence, type Layer } from './presence';

type SculptedTypeProps = Omit<
  ThreeElements['mesh'],
  'geometry' | 'material' | 'children' | 'ref'
> & {
  layer: Layer;
  text: string;
  size: number;
  depth: number;
  tracking?: number;
  /** Brightness of the front faces. */
  luminance?: number;
};

export function SculptedType({
  layer,
  text,
  size,
  depth,
  tracking = 0.08,
  luminance = 1,
  ...props
}: SculptedTypeProps) {
  const geometry = useDisposable(
    () => createTypeGeometry(text, { size, depth, tracking }),
    [text, size, depth, tracking],
  );
  const material = useDisposable(
    () =>
      createMaterial({
        layer,
        vertexShader,
        fragmentShader: studio + fragmentShader,
        uniforms: { uLuminance: { value: luminance } },
      }),
    [layer, luminance],
  );

  const mesh = useRef<Mesh>(null);
  useFrame(() => {
    if (mesh.current) mesh.current.visible = presence[layer].value > 0;
  });

  return <mesh {...props} ref={mesh} geometry={geometry} material={material} />;
}
