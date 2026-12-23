attribute vec4 aSeed;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;
varying float vLocalHeight;
varying float vPhase;

void main() {
  float tilt = sin(uTime * 0.6 + aSeed.w * 12.0) * 0.18;
  mat2 lean = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt));
  vec3 local = position;
  vec3 localNormal = normal;
  local.xy = lean * local.xy;
  localNormal.xy = lean * localNormal.xy;

  vec4 world = modelMatrix * vec4(local + buoyPosition(aSeed), 1.0);
  vNormalWorld = normalize(mat3(modelMatrix) * localNormal);
  vPositionWorld = world.xyz;
  vLocalHeight = position.y;
  vPhase = aSeed.w;
  gl_Position = projectionMatrix * viewMatrix * world;
}
