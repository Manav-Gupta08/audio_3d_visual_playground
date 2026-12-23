uniform float uTime;
uniform float uTreble;
uniform float uIntensity;
uniform float uImpulse;

// Fine debris that is thrown outward with the shards.
Particle particle(vec4 seed) {
  float z = seed.y * 2.0 - 1.0;
  float angle = seed.x * 6.28318 + uTime * 0.03;
  float planar = sqrt(1.0 - z * z);
  float radius = 2.0 + pow(seed.z, 1.4) * 8.0 + uImpulse * (0.4 + seed.w);
  vec3 position = vec3(cos(angle) * planar, z * 0.8, sin(angle) * planar) * radius;
  float glint = pow(0.5 + 0.5 * sin(uTime * (0.8 + seed.w * 2.0) + seed.x * 60.0), 12.0);
  float glow = 0.14 + glint * (0.5 + uTreble * uIntensity * 5.0);
  return Particle(position, mix(0.007, 0.02, seed.w * seed.w), glow, seed.z);
}
