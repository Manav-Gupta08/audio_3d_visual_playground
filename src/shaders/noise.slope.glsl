// The gradient of `noise3`, solved exactly. One call replaces the extra noise
// samples that finite differences would need. Requires noise.glsl.
vec3 noiseSlope3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = p - i;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec3 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  const vec2 e = vec2(0.0, 1.0);

  // xyz is the corner's gradient, w its value at p.
  vec4 n000 = vec4(hash33(i + e.xxx), 0.0);
  vec4 n100 = vec4(hash33(i + e.yxx), 0.0);
  vec4 n010 = vec4(hash33(i + e.xyx), 0.0);
  vec4 n110 = vec4(hash33(i + e.yyx), 0.0);
  vec4 n001 = vec4(hash33(i + e.xxy), 0.0);
  vec4 n101 = vec4(hash33(i + e.yxy), 0.0);
  vec4 n011 = vec4(hash33(i + e.xyy), 0.0);
  vec4 n111 = vec4(hash33(i + e.yyy), 0.0);
  n000.w = dot(n000.xyz, f - e.xxx);
  n100.w = dot(n100.xyz, f - e.yxx);
  n010.w = dot(n010.xyz, f - e.xyx);
  n110.w = dot(n110.xyz, f - e.yyx);
  n001.w = dot(n001.xyz, f - e.xxy);
  n101.w = dot(n101.xyz, f - e.yxy);
  n011.w = dot(n011.xyz, f - e.xyy);
  n111.w = dot(n111.xyz, f - e.yyy);

  // Collapse one axis at a time, keeping the difference across it.
  vec4 x00 = mix(n000, n100, u.x);
  vec4 x10 = mix(n010, n110, u.x);
  vec4 x01 = mix(n001, n101, u.x);
  vec4 x11 = mix(n011, n111, u.x);
  vec4 y0 = mix(x00, x10, u.y);
  vec4 y1 = mix(x01, x11, u.y);
  vec4 acrossX = vec4(n100.w - n000.w, n110.w - n010.w, n101.w - n001.w, n111.w - n011.w);
  vec2 alongZ = mix(acrossX.xz, acrossX.yw, u.y);
  vec3 across = vec3(
    mix(alongZ.x, alongZ.y, u.z),
    mix(x10.w - x00.w, x11.w - x01.w, u.z),
    y1.w - y0.w
  );
  return mix(y0.xyz, y1.xyz, u.z) + du * across;
}
