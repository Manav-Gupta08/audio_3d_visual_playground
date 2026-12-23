uniform float uTime;
uniform float uTreble;
uniform float uIntensity;
uniform float uPresence;
uniform float uPhase;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying vec2 vUv;

void main() {
  // Only hairlines are drawn; the pane itself is implied.
  vec2 width = fwidth(vUv);
  vec2 border = smoothstep(width * 2.0, width * 0.5, abs(abs(vUv) - 0.985));
  vec2 inside = step(abs(vUv), vec2(0.99));
  float frameLine = max(border.x * inside.y, border.y * inside.x);

  float tick = smoothstep(width.y * 2.0, 0.0, abs(vUv.y - sin(uTime * 0.2 + uPhase) * 0.9));
  float sheen = smoothstep(0.35, 0.0, abs(vUv.x + vUv.y * 0.5 - sin(uTime * 0.12 + uPhase * 2.0)));

  float strength = frameLine * 0.32 + tick * (0.08 + uTreble * uIntensity * 0.8) + sheen * 0.012;
  gl_FragColor = vec4(mix(uSecondary, uAccent, 0.6) * strength * uPresence, 1.0);
}
