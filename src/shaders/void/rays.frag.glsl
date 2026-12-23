uniform float uTime;
uniform float uTreble;
uniform float uEnergy;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying vec2 vUv;

void main() {
  float radius = length(vUv);
  vec2 direction = vUv / max(radius, 0.001);

  // Sampling noise on the unit circle makes shafts that are constant along
  // their length and seamless around the full turn.
  float broad = noise3(vec3(direction * 2.4, uTime * 0.05));
  float fine = noise3(vec3(direction * 8.0, uTime * 0.09 + 4.0));
  float shafts = smoothstep(-0.05, 0.75, broad * 0.8 + fine * 0.4);

  float falloff = pow(max(1.0 - radius, 0.0), 2.2) * smoothstep(0.0, 0.16, radius);
  float strength = 0.16 + (uEnergy * 0.4 + uTreble * 0.5) * uIntensity;
  vec3 color = mix(uAccent, uSecondary, smoothstep(0.1, 0.8, radius));
  gl_FragColor = vec4(color * shafts * falloff * strength * uPresence, 1.0);
}
