attribute vec2 aBar;

uniform sampler2D uSpectrum;
uniform float uIntensity;
uniform float uTime;

varying float vLevel;
varying float vAlong;

const float RADIUS = 2.02;

void main() {
  float level = texture2D(uSpectrum, vec2(aBar.y, 0.5)).r;
  level = pow(level, 1.6) * uIntensity;

  float length = 0.025 + level * 0.85;
  float along = position.y + 0.5;
  float radius = RADIUS + along * length;
  float angle = aBar.x + uTime * 0.03;
  vec2 outward = vec2(cos(angle), sin(angle));
  vec2 across = vec2(-outward.y, outward.x);

  vec3 local = vec3(outward * radius + across * position.x * 0.012, 0.0);
  vLevel = level;
  vAlong = along;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(local, 1.0);
}
