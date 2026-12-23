// Integer-hashed gradient noise. No sine hashing, so it is stable across GPUs.
uvec3 pcg3d(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return v;
}

vec3 hash33(vec3 cell) {
  uvec3 h = pcg3d(uvec3(ivec3(cell)));
  return vec3(h >> 8u) * (1.0 / 8388608.0) - 1.0;
}

// Roughly -1 to 1.
float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = p - i;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  const vec2 e = vec2(0.0, 1.0);

  float n000 = dot(hash33(i + e.xxx), f - e.xxx);
  float n100 = dot(hash33(i + e.yxx), f - e.yxx);
  float n010 = dot(hash33(i + e.xyx), f - e.xyx);
  float n110 = dot(hash33(i + e.yyx), f - e.yyx);
  float n001 = dot(hash33(i + e.xxy), f - e.xxy);
  float n101 = dot(hash33(i + e.yxy), f - e.yxy);
  float n011 = dot(hash33(i + e.xyy), f - e.xyy);
  float n111 = dot(hash33(i + e.yyy), f - e.yyy);

  return mix(
    mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
    mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
    u.z
  );
}

float fbm3(vec3 p) {
  float sum = 0.0;
  float amplitude = 0.5;
  for (int octave = 0; octave < 4; octave++) {
    sum += noise3(p) * amplitude;
    p = p * 2.03 + 17.1;
    amplitude *= 0.5;
  }
  return sum;
}
