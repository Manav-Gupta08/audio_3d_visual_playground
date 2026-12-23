uniform float uTime;
uniform float uTreble;
uniform float uIntensity;

// Stars above, and a thin drift of spray just over the water.
Particle particle(vec4 seed) {
  if (seed.w < 0.7) {
    float angle = (seed.x * 2.0 - 1.0) * 1.5;
    float height = pow(seed.y, 0.8);
    vec3 star = vec3(sin(angle), height * 0.85 + 0.03, -cos(angle)) * 95.0;
    float twinkle = 0.7 + 0.3 * sin(uTime * (0.4 + seed.z * 2.0) + seed.x * 90.0);
    float magnitude = pow(seed.z, 6.0);
    return Particle(star, mix(0.05, 0.2, magnitude), (0.3 + magnitude) * twinkle * height, seed.y);
  }
  vec3 spray = vec3((seed.x * 2.0 - 1.0) * 12.0, 0.0, 6.0 - seed.y * 22.0);
  spray.x += sin(uTime * 0.15 + seed.z * 40.0) * 0.8;
  spray.y = 0.05 + pow(seed.z, 2.5) * 2.4 + sin(uTime * 0.3 + seed.x * 40.0) * 0.05;
  float glint = pow(0.5 + 0.5 * sin(uTime * (0.8 + seed.z) + seed.y * 80.0), 8.0);
  return Particle(spray, 0.012, 0.12 + glint * (0.3 + uTreble * uIntensity * 3.5), seed.y);
}
