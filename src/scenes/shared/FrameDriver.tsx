import { useFrame } from '@react-three/fiber';
import { useMemo } from 'react';
import { Color } from 'three';
import { signal } from '@/audio/signal';
import { resolvePalette } from '@/config/palettes';
import { useExperienceStore } from '@/store/experienceStore';
import { audioEngine } from '@/store/playerStore';
import { useSettingsStore } from '@/store/settingsStore';
import { damp } from '@/utils/math';
import { frame } from './frame';
import { interaction } from './interaction';
import { advancePresence } from './presence';
import { uniforms } from './uniforms';

/** Longest step a single frame may advance, so a stall never causes a jump. */
const MAX_DELTA = 1 / 20;
const COLOR_LAMBDA = 3.2;
const PULSE_LAMBDA = 1.7;

/** Runs before everything else each frame and publishes shared values. */
export function FrameDriver() {
  const environment = useExperienceStore((state) => state.environment);
  const phase = useExperienceStore((state) => state.phase);
  const palette = useSettingsStore((state) => state.palette);
  const target = useMemo(() => {
    const colors = resolvePalette(palette, environment);
    return {
      accent: new Color(colors.accent),
      secondary: new Color(colors.secondary),
      deep: new Color(colors.deep),
    };
  }, [environment, palette]);

  useFrame(({ gl }, rawDelta) => {
    const settings = useSettingsStore.getState();
    const delta = Math.min(rawDelta, MAX_DELTA);
    frame.delta = delta;
    frame.motion = delta * settings.speed;
    frame.time += frame.motion;
    audioEngine.sample(delta, settings.sensitivity);

    uniforms.uIntensity.value = damp(uniforms.uIntensity.value, settings.intensity, 6, delta);
    uniforms.uTime.value = frame.time;
    uniforms.uBass.value = signal.bass;
    uniforms.uMid.value = signal.mid;
    uniforms.uTreble.value = signal.treble;
    uniforms.uEnergy.value = signal.energy;
    uniforms.uBeat.value = signal.beat;
    interaction.pulse = damp(interaction.pulse, 0, PULSE_LAMBDA, delta);
    uniforms.uPulse.value = interaction.pulse;
    uniforms.uSpectrum.value.needsUpdate = true;
    uniforms.uViewHeight.value = gl.domElement.height;

    advancePresence(environment, phase === 'landing', delta);

    const blend = 1 - Math.exp(-COLOR_LAMBDA * delta);
    uniforms.uAccent.value.lerp(target.accent, blend);
    uniforms.uSecondary.value.lerp(target.secondary, blend);
    uniforms.uDeep.value.lerp(target.deep, blend);
  }, -100);

  return null;
}
