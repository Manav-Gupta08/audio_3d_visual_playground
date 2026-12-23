varying vec2 vUv;

void main() {
  vUv = uv * 2.0 - 1.0;
  // Billboard: keep the centre, expand in view space.
  vec4 center = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  center.xy += position.xy;
  gl_Position = projectionMatrix * center;
}
