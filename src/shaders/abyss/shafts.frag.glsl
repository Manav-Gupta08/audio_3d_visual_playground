uniform float uTime;
uniform float uEnergy;
uniform float uTreble;
uniform float uIntensity;
uniform float uPresence;
uniform float uPhase;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying vec2 vUv;

void main() {
  float height = vUv.y * 0.5 + 0.5;
  // Shafts spread as they descend from a source above the frame.
  float x = vUv.x / mix(1.35, 0.75, height) + uPhase;
  float broad = noise3(vec3(x * 3.1, uTime * 0.07, uPhase * 7.0));
  float fine = noise3(vec3(x * 9.0, uTime * 0.12, uPhase * 3.0));
  float shaft = smoothstep(0.0, 0.7, broad + fine * 0.35);

  float fall = pow(height, 1.7) * smoothstep(1.0, 0.72, height) * 1.5 * smoothstep(1.0, 0.55, abs(vUv.x));
  float strength = 0.16 + (uEnergy * 0.28 + uTreble * 0.12) * uIntensity;
  gl_FragColor = vec4(mix(uSecondary, uAccent, height) * shaft * fall * strength * uPresence, 1.0);
}
