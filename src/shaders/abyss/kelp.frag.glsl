uniform float uMid;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying float vAlong;
varying float vAcross;
varying vec4 vSeed;
varying float vDepth;

void main() {
  float edge = smoothstep(0.35, 1.0, abs(vAcross));
  float vein = exp(-vAcross * vAcross * 30.0);
  vec3 color = mix(uSecondary, uAccent, vAlong) * (0.05 + edge * 0.16 + vein * 0.1);
  color *= (0.35 + vAlong) * (1.0 + uMid * uIntensity * 1.6) * exp(-vDepth * 0.07);
  gl_FragColor = vec4(color * uPresence, 1.0);
}
