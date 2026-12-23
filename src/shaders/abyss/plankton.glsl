uniform float uTime;
uniform float uBass;
uniform float uTreble;
uniform float uPulse;
uniform float uIntensity;

// Bioluminescence: motes drift with the swell and flare on treble.
Particle particle(vec4 seed) {
  vec3 position = (seed.xyz * 2.0 - 1.0) * vec3(11.0, 5.0, 9.0);
  position.y = mod(position.y + 5.0 + uTime * (0.05 + seed.w * 0.09), 10.0) - 4.6;
  position.x += sin(uTime * 0.2 + position.y * 0.8 + seed.x * 30.0) * 0.45;
  position.y += sin(uTime * 0.5 + position.x * 0.5) * (0.12 + uBass * uIntensity * 0.35);

  float flare = pow(0.5 + 0.5 * sin(uTime * (0.6 + seed.w * 1.8) + seed.y * 70.0), 9.0);
  float glow = 0.1 + flare * (0.45 + uTreble * uIntensity * 6.0) + uPulse * seed.w * 0.8;
  float size = mix(0.009, 0.034, pow(seed.w, 3.0));
  return Particle(position, size, glow, seed.z);
}
