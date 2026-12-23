uniform float uTime;
uniform float uBass;
uniform float uBeat;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying vec2 vUv;

void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  float bass = uBass * uIntensity;
  float angle = atan(vUv.y, vUv.x);

  float flicker = noise3(vec3(cos(angle) * 2.0, sin(angle) * 2.0, uTime * 0.35));
  float halo = pow(1.0 - r, 3.2 - min(bass, 1.0)) * (0.55 + flicker * 0.35);
  float heart = exp(-r * r * (260.0 - min(bass, 1.0) * 110.0));

  // Pressure waves: rings that leave the core and thin out.
  float phase = fract(uTime * 0.3);
  float ring = exp(-pow((r - phase) * 26.0, 2.0)) * (1.0 - phase) * bass * 0.5;

  vec3 color = mix(uSecondary, uAccent, smoothstep(0.7, 0.0, r)) * halo * (0.5 + bass * 0.75);
  color += vec3(1.0, 0.94, 0.97) * heart * (1.1 + uBeat * uIntensity * 1.1);
  color += uAccent * ring;
  gl_FragColor = vec4(color * uPresence, 1.0);
}
