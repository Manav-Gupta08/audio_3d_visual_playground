uniform float uTime;
uniform float uBass;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying float vAlong;
varying float vAcross;
varying vec4 vSeed;

void main() {
  float bass = uBass * uIntensity;
  // Clamped because multisampling can extrapolate just past the strand's edge.
  float body = max(1.0 - vAcross * vAcross, 0.0) * smoothstep(1.0, 0.55, vAlong) * smoothstep(0.0, 0.08, vAlong);
  float charge = pow(fract(vSeed.w + uTime * (0.12 + vSeed.y * 0.12) - vAlong * 0.9), 9.0);
  vec3 color = mix(uAccent, uSecondary, vAlong);
  color = mix(color, vec3(1.0), charge * 0.4);
  gl_FragColor = vec4(color * body * (0.22 + charge * (0.9 + bass * 3.0)) * uPresence, 1.0);
}
