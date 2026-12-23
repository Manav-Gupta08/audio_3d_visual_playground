uniform float uTime;
uniform float uBass;
uniform float uIntensity;
uniform float uPresence;
uniform float uMirror;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying vec2 vUv;

const float LIMB = 0.31;

void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  float angle = atan(vUv.y, vUv.x);
  float streamers = 0.7 + 0.5 * noise3(vec3(cos(angle) * 1.8, sin(angle) * 1.8, uTime * 0.12));
  float outside = max(r - LIMB, 0.0);
  float fade = smoothstep(1.0, 0.45, r);
  float glow = exp(-outside * (8.5 - min(uBass * uIntensity, 1.0) * 3.4)) * fade * streamers;
  vec3 color = mix(uAccent, uSecondary, smoothstep(0.0, 0.5, outside));
  gl_FragColor = vec4(
    color * glow * (0.3 + uBass * uIntensity * 0.45) * mix(1.0, 0.4, uMirror) * uPresence,
    1.0
  );
}
