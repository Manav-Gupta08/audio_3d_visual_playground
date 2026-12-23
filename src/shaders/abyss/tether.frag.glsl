uniform float uPresence;
uniform vec3 uAccent;

varying float vAlong;

void main() {
  gl_FragColor = vec4(uAccent * smoothstep(0.0, 1.0, vAlong) * 0.16 * uPresence, 1.0);
}
