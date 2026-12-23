attribute vec4 aPlacement;

uniform float uBass;
uniform float uIntensity;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;
varying vec3 vBox;
varying float vSeed;
varying vec3 vSize;

// aPlacement: x, z, height, seed. The base geometry is a unit cube resting on
// the waterline.
void main() {
  float height = aPlacement.z * (1.0 + uBass * uIntensity * 0.16 * (0.4 + aPlacement.w));
  vec3 size = vec3(0.34 + aPlacement.w * 0.3, height, 0.24);
  float angle = (aPlacement.w - 0.5) * 0.9;
  mat2 turn = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));

  vec3 local = position * size;
  local.xz = turn * local.xz;
  vec3 localNormal = normal;
  localNormal.xz = turn * localNormal.xz;
  local.xz += aPlacement.xy;

  vec4 world = modelMatrix * vec4(local, 1.0);
  vPositionWorld = world.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * localNormal);
  vBox = position;
  vSize = size;
  vSeed = aPlacement.w;
  gl_Position = projectionMatrix * viewMatrix * world;
}
