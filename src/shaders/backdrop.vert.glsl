uniform float uTime;

varying vec3 vDirection;
varying float vDrift;

void main() {
  vDirection = position;
  // Broad enough to survive interpolation, so it never has to run per pixel.
  vDrift = noise3(position * 2.2 + vec3(0.0, uTime * 0.02, uTime * 0.013));
  // Rotation only, so the backdrop stays infinitely far away.
  vec4 clip = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = clip.xyww;
}
