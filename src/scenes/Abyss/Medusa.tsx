import { useFrame, type ThreeElements } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { DoubleSide, type Group } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import { frame } from '@/scenes/shared/frame';
import { Ribbons } from '@/scenes/shared/Ribbons';
import bellFragment from '@/shaders/abyss/bell.frag.glsl?raw';
import bellVertex from '@/shaders/abyss/bell.vert.glsl?raw';
import medusa from '@/shaders/abyss/medusa.glsl?raw';
import tentacleCurve from '@/shaders/abyss/tentacles.glsl?raw';
import tentacleFragment from '@/shaders/abyss/tentacles.frag.glsl?raw';
import noise from '@/shaders/noise.glsl?raw';

type MedusaProps = Omit<ThreeElements['group'], 'ref' | 'children'> & {
  /** Offsets the swimming cycle so a group never moves in unison. */
  phase: number;
  strands: number;
};

/** A translucent swimmer. The low end contracts its bell. */
export function Medusa({ phase, strands, ...props }: MedusaProps) {
  const drift = useRef<Group>(null);
  const own = useMemo(() => ({ uPhase: { value: phase } }), [phase]);
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'abyss',
        glow: true,
        side: DoubleSide,
        vertexShader: noise + medusa + bellVertex,
        fragmentShader: bellFragment,
        uniforms: own,
      }),
    [own],
  );

  useFrame(() => {
    if (!drift.current) return;
    const t = frame.time * 0.22 + phase * 20;
    drift.current.position.set(
      Math.sin(t * 0.7) * 0.25,
      Math.sin(t) * 0.3,
      Math.cos(t * 0.5) * 0.2,
    );
    drift.current.rotation.set(Math.sin(t * 0.6) * 0.14, t * 0.25, Math.cos(t * 0.8) * 0.12);
  });

  return (
    <group {...props}>
      <group ref={drift}>
        <mesh material={material} frustumCulled={false}>
          <sphereGeometry args={[1, 96, 40, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        </mesh>
        <Ribbons
          layer="abyss"
          count={strands}
          segments={70}
          curve={medusa + tentacleCurve}
          fragmentShader={tentacleFragment}
          seed={Math.round(phase * 1000) + 31}
          uniforms={own}
        />
      </group>
    </group>
  );
}
