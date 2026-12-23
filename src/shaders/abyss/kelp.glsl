uniform float uTime;
uniform float uBass;
uniform float uIntensity;

// Fronds rooted in an arc behind the swimmers, leaning with the current.
vec3 curve(float t, vec4 seed) {
  float angle = seed.x * 6.28318;
  float radius = 4.2 + seed.y * 6.0;
  float height = 2.0 + seed.z * 4.2;
  vec3 p = vec3(cos(angle) * radius, -4.1 + t * height, -abs(sin(angle)) * radius - 1.6);
  float current = uTime * 0.4 - t * 1.8 + p.x * 0.3;
  float lean = t * t * (0.7 + uBass * uIntensity * 0.9);
  p.x += (sin(current) * 0.55 + noise3(vec3(p.xy * 0.5, uTime * 0.2)) * 0.8) * lean;
  p.z += cos(current * 0.8 + seed.w * 6.0) * 0.4 * lean;
  return p;
}

float curveWidth(float t, vec4 seed) {
  return (0.03 + seed.w * 0.05) * sin(clamp(t, 0.0, 1.0) * 2.9 + 0.2) *
    (1.0 + 0.3 * sin(t * 26.0 + seed.x * 40.0));
}
