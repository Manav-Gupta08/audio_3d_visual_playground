attribute vec2 aGlyph;
attribute vec3 aCentroid;
attribute vec4 aSeed;

uniform float uPresence;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;

void main() {
  // A crack travels along the word, so only part of it is ever broken.
  float crack = exp(-pow(aGlyph.x - sin(uTime * 0.16) * 1.1, 2.0) * 5.0);
  float amount = crack * 0.14 + (0.25 + crack) * (uBass * uIntensity * 0.06 + uImpulse * 0.3);
  amount += (1.0 - uPresence) * 2.4;
  amount *= 0.25 + aSeed.x;

  vec3 axis = normalize(aSeed.yzw * 2.0 - 1.0 + vec3(0.01));
  mat3 turn = rotation(axis, amount * 1.1);
  vec3 away = normalize(vec3((aSeed.yz * 2.0 - 1.0) * 0.6, 0.8 + aSeed.w)) * amount;

  vec3 local = aCentroid + turn * (position - aCentroid) + away;
  vec4 world = modelMatrix * vec4(local, 1.0);
  vPositionWorld = world.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * turn * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
