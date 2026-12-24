uniform float uEnergy;
uniform float uTreble;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying vec2 vUv;
varying float vShaft;

void main() {
  float height = vUv.y * 0.5 + 0.5;
  float shaft = smoothstep(0.0, 0.7, vShaft);
  float fall = pow(height, 1.7) * smoothstep(1.0, 0.72, height) * 1.5 * smoothstep(1.0, 0.55, abs(vUv.x));
  float strength = 0.16 + (uEnergy * 0.28 + uTreble * 0.12) * uIntensity;
  gl_FragColor = vec4(mix(uSecondary, uAccent, height) * shaft * fall * strength * uPresence, 1.0);
}
