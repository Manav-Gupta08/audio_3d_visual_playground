// The buoy and its tether evaluate the same position, so they never separate.
vec3 buoyAnchor(vec4 seed) {
  float angle = seed.x * 6.28318;
  float radius = 3.4 + seed.y * 4.6;
  return vec3(cos(angle) * radius, -4.0, sin(angle) * radius - 2.0);
}

vec3 buoyPosition(vec4 seed) {
  vec3 anchor = buoyAnchor(seed);
  vec3 p = anchor + vec3(0.0, 3.0 + seed.z * 3.4, 0.0);
  p.x += sin(uTime * 0.31 + seed.w * 20.0) * 0.5;
  p.z += cos(uTime * 0.27 + seed.x * 20.0) * 0.4;
  p.y += swell(anchor.xz) * 0.9;
  return p;
}
