uniform float uPresence;

varying vec3 vPositionWorld;

void main() {
  vec3 direction = normalize(vPositionWorld - cameraPosition);
  vec3 color = horizonGlow(direction.y, direction.x);
  gl_FragColor = vec4(color * uPresence, 1.0);
}
