uniform float uTime;
uniform float uBass;
uniform float uIntensity;
uniform float uPhase;

// One swimming stroke: a quick contraction, then a long glide.
float stroke() {
  float cycle = fract(uTime * 0.16 + uPhase);
  float pull = smoothstep(0.0, 0.22, cycle) * (1.0 - smoothstep(0.22, 0.95, cycle));
  return pull * 0.55 + min(uBass * uIntensity, 1.4) * 0.5;
}
