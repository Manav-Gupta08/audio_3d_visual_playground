// Hang from the rim and trail behind each stroke.
vec3 curve(float t, vec4 seed) {
  bool oral = seed.w > 0.72;
  float angle = seed.x * 6.28318;
  float pull = stroke();
  float attach = oral ? 0.16 : 1.1 - pull * 0.3;
  float length = oral ? 1.7 + seed.y * 0.6 : 2.2 + seed.y * 2.2;

  float radius = attach * (1.0 - t * 0.35);
  vec3 p = vec3(cos(angle) * radius, -0.2 - t * length * (1.0 - pull * 0.12), sin(angle) * radius);
  float lag = uTime * 0.55 - t * 2.6 + uPhase * 6.0;
  p.x += (sin(lag + seed.z * 6.0) * 0.2 + noise3(vec3(p.y * 0.8, lag * 0.5, seed.x * 9.0)) * 0.5) * t;
  p.z += (cos(lag * 0.9 + seed.y * 6.0) * 0.2 + noise3(vec3(seed.x * 9.0, p.y * 0.8, lag * 0.5)) * 0.5) * t;
  return p;
}

float curveWidth(float t, vec4 seed) {
  float oral = step(0.72, seed.w);
  float frill = 1.0 + oral * 0.6 * sin(t * 40.0 + seed.x * 20.0);
  return mix(0.007, 0.05, oral) * (1.0 - t * 0.85) * frill;
}
