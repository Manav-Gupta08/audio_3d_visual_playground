uniform float uTime;

// A distant, evenly spread star shell.
Particle particle(vec4 seed) {
  float z = seed.y * 2.0 - 1.0;
  float angle = seed.x * 6.28318 + uTime * 0.004;
  float planar = sqrt(1.0 - z * z);
  vec3 position = vec3(cos(angle) * planar, z, sin(angle) * planar) * mix(14.0, 45.0, seed.z);
  float twinkle = 0.75 + 0.25 * sin(uTime * (0.5 + seed.w * 2.0) + seed.x * 80.0);
  float magnitude = pow(seed.w, 7.0);
  return Particle(position, mix(0.02, 0.085, magnitude), (0.25 + magnitude * 1.3) * twinkle, seed.z);
}
