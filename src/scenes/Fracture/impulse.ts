import { useFrame } from '@react-three/fiber';
import { frame } from '@/scenes/shared/frame';
import { uniforms } from '@/scenes/shared/uniforms';

/** Displacement shared by every fragment in the scene. */
export const impulse = { uImpulse: { value: 0 } };

const STIFFNESS = 26;
const DAMPING = 2 * Math.sqrt(STIFFNESS);
const KICK = 9;

let velocity = 0;
let previousBeat = 0;

/** A critically damped spring struck by each transient: it returns without bouncing. */
export function useImpulse() {
  useFrame(() => {
    const { value } = impulse.uImpulse;
    // The shared uniform already carries the reduced-motion attenuation.
    const beat = uniforms.uBeat.value;
    if (beat > previousBeat) velocity += KICK * beat * uniforms.uIntensity.value;
    previousBeat = beat;

    const rest = uniforms.uPulse.value * 0.35;
    velocity += (STIFFNESS * (rest - value) - DAMPING * velocity) * frame.delta;
    impulse.uImpulse.value = Math.min(value + velocity * frame.delta, 1.6);
  });
}
