uniform float uTime;
uniform float uTreble;
uniform float uEnergy;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying float vAlong;
varying float vAcross;
varying vec4 vSeed;

void main() {
  float body = max(1.0 - vAcross * vAcross, 0.0) * smoothstep(1.0, 0.35, vAlong);
  float bead = pow(0.5 + 0.5 * sin(vAlong * 60.0 - uTime * 2.0 + vSeed.x * 30.0), 8.0);
  vec3 color = mix(uAccent, uSecondary, vAlong);
  float strength = 0.28 + uEnergy * uIntensity * 0.45 + bead * (0.2 + uTreble * uIntensity * 2.2);
  gl_FragColor = vec4(color * body * strength * uPresence, 1.0);
}
