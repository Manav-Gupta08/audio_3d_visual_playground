uniform float uTime;
uniform float uBass;
uniform float uIntensity;

// Strands spiral out of the core and sway with the low end.
vec3 curve(float t, vec4 seed) {
  float bass = uBass * uIntensity;
  float angle = seed.x * 6.28318 + t * (2.2 + seed.y * 3.4) + uTime * 0.07;
  float radius = 0.25 + pow(t, 0.8) * (2.2 + seed.z * 3.0);
  float height = (seed.w * 2.0 - 1.0) * t * 2.2;
  vec3 p = vec3(cos(angle) * radius, height, sin(angle) * radius);
  vec3 sway = vec3(
    noise3(p * 0.6 + vec3(uTime * 0.16, seed.x * 9.0, 0.0)),
    noise3(p * 0.6 + vec3(0.0, uTime * 0.14, seed.y * 9.0)),
    noise3(p * 0.6 + vec3(seed.z * 9.0, 0.0, uTime * 0.15))
  );
  return p + sway * t * (0.9 + bass * 1.1);
}

float curveWidth(float t, vec4 seed) {
  return mix(0.018, 0.004, t) * (0.7 + seed.y);
}
