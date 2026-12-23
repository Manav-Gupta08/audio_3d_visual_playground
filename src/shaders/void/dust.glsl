uniform float uTime;
uniform float uTreble;
uniform float uPulse;
uniform float uIntensity;

// A slow shell of dust around the sculpture. Treble picks out individual motes.
Particle particle(vec4 seed) {
  float angle = seed.x * 6.28318 + uTime * 0.02 * (1.4 - seed.y);
  float radius = 3.0 + pow(seed.y, 0.6) * 11.0;
  float height = (seed.z * 2.0 - 1.0) * (1.0 + radius * 0.42);
  vec3 position = vec3(cos(angle) * radius, height, sin(angle) * radius);
  position += 0.35 * vec3(
    sin(uTime * 0.21 + seed.w * 40.0),
    sin(uTime * 0.17 + seed.x * 40.0),
    sin(uTime * 0.19 + seed.z * 40.0)
  );
  position *= 1.0 + uPulse * 0.05 / (1.0 + radius * 0.2);

  float twinkle = pow(0.5 + 0.5 * sin(uTime * (1.0 + seed.w * 3.0) + seed.x * 90.0), 6.0);
  float treble = uTreble * uIntensity;
  float glow = 0.18 + 0.42 * seed.w * seed.w + twinkle * (0.3 + treble * 6.0);
  float size = mix(0.008, 0.026, seed.w * seed.w) * (1.0 + twinkle * treble * 0.8);
  return Particle(position, size, glow, seed.y);
}
