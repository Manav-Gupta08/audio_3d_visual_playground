varying vec3 vDirection;

void main() {
  vDirection = position;
  // Rotation only, so the backdrop stays infinitely far away.
  vec4 clip = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = clip.xyww;
}
