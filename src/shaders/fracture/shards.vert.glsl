attribute vec4 aSeed;
attribute vec3 aDirection;
attribute vec3 aEdge;

uniform float uLayer;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;
varying vec3 vEdge;
varying float vSeed;

void main() {
  float bass = uBass * uIntensity;

  // Bass opens the shell a controlled amount; transients kick each shard
  // outward by its own share.
  float radius = mix(1.75, 4.6, pow(aSeed.x, 1.5));
  radius += bass * 0.35 + uImpulse * (0.35 + aSeed.y * 1.0);
  radius += sin(uTime * 0.4 + aSeed.z * 20.0) * 0.06;

  vec3 axis = normalize(aSeed.yzw * 2.0 - 1.0 + vec3(0.01));
  mat3 spin = rotation(axis, aSeed.w * 6.28318 + uTime * (0.08 + aSeed.y * 0.16) + uImpulse * 0.7);
  vec3 stretch = vec3(0.45 + aSeed.y * 0.6, 1.0 + aSeed.z * 1.5, 0.22 + aSeed.w * 0.25);
  float size = mix(0.13, 0.4, pow(aSeed.w, 2.0));

  vec3 local = spin * (position * stretch * size) + aDirection * radius * vec3(1.18, 0.86, 1.0);
  vec3 localNormal = spin * normalize(normal / stretch);

  vec4 world = modelMatrix * vec4(local, 1.0);
  vPositionWorld = world.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * localNormal);
  vEdge = aEdge;
  vSeed = aSeed.x;
  gl_Position = projectionMatrix * viewMatrix * world;
}
