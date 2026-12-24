import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import {
  BackSide,
  CustomBlending,
  HalfFloatType,
  Matrix4,
  Mesh,
  NoBlending,
  OneFactor,
  OneMinusSrcAlphaFactor,
  PlaneGeometry,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  type Group,
} from 'three';
import { QUALITY } from '@/config/quality';
import { signal } from '@/audio/signal';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import { frame } from '@/scenes/shared/frame';
import { uniforms } from '@/scenes/shared/uniforms';
import marchFragment from '@/shaders/nebula/clouds.frag.glsl?raw';
import marchVertex from '@/shaders/nebula/clouds.vert.glsl?raw';
import veilFragment from '@/shaders/nebula/veil.frag.glsl?raw';
import veilVertex from '@/shaders/nebula/veil.vert.glsl?raw';
import { useSettingsStore } from '@/store/settingsStore';
import { createNoiseVolume } from '@/utils/noiseVolume';

/** The clouds hold no fine detail, so they are marched at half resolution. */
const RESOLUTION = 0.5;
/** After every object has moved, and just before the effect composer renders. */
const BEFORE_RENDER = 0.5;
/** Matches the flattened bounds in the shader. */
const FLATTENING = 1 / 1.55;

const bufferSize = new Vector2();

/** Ray-marched dust lit from its centre. */
export function Clouds() {
  const anchor = useRef<Group>(null);
  const volume = useDisposable(() => createNoiseVolume(), []);
  const buffer = useDisposable(
    () => new WebGLRenderTarget(1, 1, { type: HalfFloatType, depthBuffer: false }),
    [],
  );
  const own = useMemo(
    () => ({
      uDrift: { value: 0 },
      uSteps: { value: QUALITY.medium.cloudSteps },
      uClipToLocal: { value: new Matrix4() },
      uEye: { value: new Vector3() },
    }),
    [],
  );

  const march = useDisposable(
    () =>
      createMaterial({
        layer: 'nebula',
        depthTest: false,
        depthWrite: false,
        blending: NoBlending,
        vertexShader: marchVertex,
        fragmentShader: marchFragment,
        uniforms: { ...own, uVolume: { value: volume } },
      }),
    [own, volume],
  );
  const screen = useDisposable(() => new PlaneGeometry(2, 2), []);
  const pass = useMemo(() => {
    const quad = new Mesh(screen, march);
    quad.frustumCulled = false;
    return new Scene().add(quad);
  }, [screen, march]);

  const veil = useDisposable(
    () =>
      createMaterial({
        layer: 'nebula',
        side: BackSide,
        depthWrite: false,
        // The march accumulates premultiplied light.
        blending: CustomBlending,
        blendSrc: OneFactor,
        blendDst: OneMinusSrcAlphaFactor,
        vertexShader: veilVertex,
        fragmentShader: veilFragment,
        uniforms: { uClouds: { value: buffer.texture } },
      }),
    [buffer],
  );

  useFrame(({ gl, camera }) => {
    if (!anchor.current) return;
    own.uSteps.value = QUALITY[useSettingsStore.getState().quality].cloudSteps;
    const push = signal.mid * 1.6 + signal.treble * 0.5;
    own.uDrift.value += frame.motion * (0.12 + push * uniforms.uIntensity.value);

    camera.updateMatrixWorld();
    anchor.current.updateWorldMatrix(true, false);
    const toLocal = own.uClipToLocal.value.copy(anchor.current.matrixWorld).invert();
    own.uEye.value.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(toLocal);
    toLocal.multiply(camera.matrixWorld).multiply(camera.projectionMatrixInverse);

    gl.getDrawingBufferSize(bufferSize).multiplyScalar(RESOLUTION).ceil();
    buffer.setSize(bufferSize.x, bufferSize.y);
    gl.setRenderTarget(buffer);
    gl.render(pass, camera);
    gl.setRenderTarget(null);
  }, BEFORE_RENDER);

  return (
    <group ref={anchor}>
      <mesh material={veil} scale={[1, FLATTENING, 1]} renderOrder={-2}>
        <sphereGeometry args={[6.05, 32, 24]} />
      </mesh>
    </group>
  );
}
