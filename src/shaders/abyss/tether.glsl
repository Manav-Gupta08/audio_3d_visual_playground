vec3 curve(float t, vec4 seed) {
  vec3 from = buoyAnchor(seed);
  vec3 to = buoyPosition(seed);
  vec3 p = mix(from, to, t);
  p.x += sin(t * 3.14159) * sin(uTime * 0.3 + seed.y * 9.0) * 0.35;
  return p;
}

float curveWidth(float t, vec4 seed) {
  return 0.006;
}
