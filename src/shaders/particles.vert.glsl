// Shared by every particle system. A scene supplies `Particle particle(vec4 seed)`.
attribute vec4 aSeed;

uniform float uFocus;
uniform float uViewHeight;
uniform float uPresence;

varying vec2 vUv;
varying float vGlow;
varying float vBlur;
varying float vTint;

void main() {
  Particle p = particle(aSeed);
  vec4 center = modelViewMatrix * vec4(p.position, 1.0);
  float depth = max(-center.z, 0.001);

  // Foreground particles fall out of focus: larger, softer and dimmer.
  float blur = smoothstep(0.25, 0.9, (uFocus - depth) / uFocus);
  float size = p.size * (1.0 + blur * 2.5);

  // Hold distant particles at about a pixel and a half and dim them instead,
  // which avoids sub-pixel shimmer.
  float pixels = size * projectionMatrix[1][1] * uViewHeight / depth;
  float grow = max(1.0, 1.6 / pixels);

  center.xy += position.xy * size * grow * 2.0;
  gl_Position = projectionMatrix * center;

  vUv = position.xy * 2.0;
  vBlur = blur;
  vTint = p.tint;
  vGlow = p.glow * uPresence * smoothstep(0.2, 1.6, depth) / (grow * grow * (1.0 + blur * 7.0));
}
