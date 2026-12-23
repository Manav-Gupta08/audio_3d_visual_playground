uniform vec3 uAccent;
uniform vec3 uSecondary;

varying vec2 vUv;
varying float vGlow;
varying float vBlur;
varying float vTint;

void main() {
  float distance = length(vUv);
  if (distance > 1.0) discard;

  float point = exp(-distance * distance * 5.0) - 0.0067;
  float disc = smoothstep(1.0, 0.75, distance) * 0.55;
  float shape = mix(point, disc, vBlur);

  vec3 color = mix(vec3(0.82, 0.88, 1.0), mix(uAccent, uSecondary, vTint), 0.35 + vTint * 0.5);
  gl_FragColor = vec4(color * shape * vGlow, 1.0);
}
