uniform float uTime;
uniform float uTreble;
uniform float uIntensity;

const float CLUSTERS = 26.0;

// Particles share a cluster. Each cluster blooms on its own cycle and is lit
// only by treble, so nothing sparkles in silence.
Particle particle(vec4 seed) {
  float cluster = floor(seed.x * CLUSTERS);
  float clock = uTime * 0.55 + cluster * 0.618;
  float age = fract(clock);
  vec3 anchor = hash33(vec3(cluster, floor(clock), 3.0));
  vec3 origin = normalize(anchor + vec3(0.001)) * mix(1.4, 4.4, abs(anchor.x));
  origin.y *= 0.55;

  vec3 direction = normalize(seed.yzw * 2.0 - 1.0 + vec3(0.001));
  float reach = 1.0 - pow(1.0 - age, 3.0);
  vec3 position = origin + direction * reach * mix(0.15, 0.75, fract(seed.x * CLUSTERS));

  float glow = pow(1.0 - age, 2.0) * smoothstep(0.0, 0.05, age);
  return Particle(position, 0.016, glow * uTreble * uIntensity * 5.0, fract(cluster * 0.37));
}
