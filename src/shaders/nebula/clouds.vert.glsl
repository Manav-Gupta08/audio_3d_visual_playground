uniform mat4 uClipToLocal;
uniform vec3 uEye;

varying vec3 vRay;

// Covers the whole buffer and hands each pixel its view ray in cloud space.
void main() {
  vec4 far = uClipToLocal * vec4(position.xy, 1.0, 1.0);
  vRay = far.xyz / far.w - uEye;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
