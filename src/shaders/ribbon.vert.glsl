// Camera-facing strips. A scene supplies `vec3 curve(float t, vec4 seed)` and
// `float curveWidth(float t, vec4 seed)`.
attribute vec4 aSeed;

varying float vAlong;
varying float vAcross;
varying vec4 vSeed;
varying float vDepth;

void main() {
  float t = position.x;
  vec4 here = modelViewMatrix * vec4(curve(t, aSeed), 1.0);
  vec4 ahead = modelViewMatrix * vec4(curve(t + 0.01, aSeed), 1.0);

  vec3 tangent = normalize(ahead.xyz - here.xyz + vec3(1e-5));
  vec3 side = normalize(cross(tangent, normalize(here.xyz)));
  here.xyz += side * position.y * curveWidth(t, aSeed);

  vAlong = t;
  vAcross = position.y;
  vSeed = aSeed;
  vDepth = -here.z;
  gl_Position = projectionMatrix * here;
}
