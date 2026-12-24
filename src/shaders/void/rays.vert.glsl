uniform float uTime;

varying vec2 vUv;
varying float vShaft;

// Drawn on a disc whose segments fan out from the centre. Shafts are constant
// along their length, so sampling noise once per segment is enough.
void main() {
  vUv = uv * 2.0 - 1.0;
  vec2 direction = normalize(vUv);
  float broad = noise3(vec3(direction * 2.4, uTime * 0.05));
  float fine = noise3(vec3(direction * 8.0, uTime * 0.09 + 4.0));
  vShaft = broad * 0.8 + fine * 0.4;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
