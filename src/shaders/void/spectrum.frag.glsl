uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying float vLevel;
varying float vAlong;

void main() {
  vec3 color = mix(uAccent, uSecondary, vAlong);
  float strength = (0.25 + vLevel * 2.4) * (1.0 - vAlong * 0.75);
  gl_FragColor = vec4(color * strength * uPresence, 1.0);
}
