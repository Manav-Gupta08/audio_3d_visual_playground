uniform float uTreble;
uniform float uEnergy;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying vec2 vUv;
varying float vShaft;

void main() {
  float radius = length(vUv);
  float shafts = smoothstep(-0.05, 0.75, vShaft);

  float falloff = pow(max(1.0 - radius, 0.0), 2.2) * smoothstep(0.0, 0.16, radius);
  float strength = 0.16 + (uEnergy * 0.4 + uTreble * 0.5) * uIntensity;
  vec3 color = mix(uAccent, uSecondary, smoothstep(0.1, 0.8, radius));
  gl_FragColor = vec4(color * shafts * falloff * strength * uPresence, 1.0);
}
