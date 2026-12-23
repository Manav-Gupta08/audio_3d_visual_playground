attribute vec2 aGlyph;

uniform float uPresence;
uniform float uTime;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;

void main() {
  // Letters settle in from depth and drift apart as the layer fades.
  float away = 1.0 - uPresence;
  float stagger = away * (1.0 + abs(aGlyph.x) * 0.6);
  vec3 offset = vec3(aGlyph.x * 1.1, sin(aGlyph.y * 2.4) * 0.35, 1.6) * stagger;
  offset.y += sin(uTime * 0.4 + aGlyph.y * 0.7) * 0.012;

  vec4 world = modelMatrix * vec4(position + offset, 1.0);
  vPositionWorld = world.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
