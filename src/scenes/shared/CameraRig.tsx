import { useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { PerspectiveCamera, Spherical, Vector3 } from 'three';
import { signal } from '@/audio/signal';
import { usePointerParallax } from '@/hooks/usePointerParallax';
import { useExperienceStore } from '@/store/experienceStore';
import { damp } from '@/utils/math';
import { FRAMING, LANDING_FRAMING } from './framing';
import { frame } from './frame';
import { interaction } from './interaction';
import { uniforms } from './uniforms';

/** Settles within roughly 1.3 seconds, matching the environment cross-fade. */
const GLIDE_LAMBDA = 3;
const PARALLAX_LAMBDA = 2.6;
const PARALLAX_YAW = 0.11;
const PARALLAX_PITCH = 0.06;
/** Framings are composed for this aspect; narrower windows step back to fit. */
const REFERENCE_ASPECT = 1.5;

const offset = new Vector3();
const spherical = new Spherical();

/** Glides between framings and layers pointer parallax on top. */
export function CameraRig() {
  const phase = useExperienceStore((state) => state.phase);
  const environment = useExperienceStore((state) => state.environment);
  const framing = phase === 'landing' ? LANDING_FRAMING : FRAMING[environment];

  const parallax = useReducedMotion() ? 0 : 1;

  const pose = useRef({
    position: new Vector3(...LANDING_FRAMING.position),
    target: new Vector3(...LANDING_FRAMING.target),
    fov: LANDING_FRAMING.fov,
    yaw: 0,
    pitch: 0,
    zoom: 1,
  });

  usePointerParallax();

  useFrame(({ camera, size }) => {
    if (!(camera instanceof PerspectiveCamera)) return;
    const { delta } = frame;
    const { position, target } = pose.current;

    position.x = damp(position.x, framing.position[0], GLIDE_LAMBDA, delta);
    position.y = damp(position.y, framing.position[1], GLIDE_LAMBDA, delta);
    position.z = damp(position.z, framing.position[2], GLIDE_LAMBDA, delta);
    target.x = damp(target.x, framing.target[0], GLIDE_LAMBDA, delta);
    target.y = damp(target.y, framing.target[1], GLIDE_LAMBDA, delta);
    target.z = damp(target.z, framing.target[2], GLIDE_LAMBDA, delta);
    pose.current.fov = damp(pose.current.fov, framing.fov, GLIDE_LAMBDA, delta);

    pose.current.yaw = damp(
      pose.current.yaw,
      interaction.orbit.yaw + interaction.pointer.x * PARALLAX_YAW * parallax,
      PARALLAX_LAMBDA,
      delta,
    );
    pose.current.pitch = damp(
      pose.current.pitch,
      interaction.orbit.pitch + interaction.pointer.y * PARALLAX_PITCH * parallax,
      PARALLAX_LAMBDA,
      delta,
    );

    pose.current.zoom = damp(pose.current.zoom, interaction.zoom, PARALLAX_LAMBDA, delta);

    const fit = Math.max(1, REFERENCE_ASPECT / (size.width / size.height)) ** 0.75;

    spherical.setFromVector3(offset.copy(position).sub(target));
    spherical.theta += pose.current.yaw;
    spherical.phi += pose.current.pitch;
    spherical.radius *= fit * pose.current.zoom * (1 - signal.bass * 0.025 * parallax);
    spherical.makeSafe();

    camera.position.setFromSpherical(spherical).add(target);
    if (framing.floor !== undefined) camera.position.y = Math.max(camera.position.y, framing.floor);
    camera.lookAt(target);
    camera.fov = pose.current.fov;
    camera.updateProjectionMatrix();
    uniforms.uFocus.value = spherical.radius;
  }, -50);

  return null;
}
