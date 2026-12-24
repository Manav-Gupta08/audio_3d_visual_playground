uniform float uTime;
uniform float uPhase;
uniform float uHalfWidth;

varying vec2 vUv;
varying float vShaft;

// Shafts spread as they descend from a source above the frame. Each column of
// the sheet follows one of them, so noise is sampled per column, not per pixel.
void main() {
  float height = uv.y;
  float beam = (uv.x * 2.0 - 1.0) / 0.75;
  vUv = vec2(clamp(beam * mix(1.35, 0.75, height), -1.0, 1.0), height * 2.0 - 1.0);

  float x = beam + uPhase;
  float broad = noise3(vec3(x * 3.1, uTime * 0.07, uPhase * 7.0));
  float fine = noise3(vec3(x * 9.0, uTime * 0.12, uPhase * 3.0));
  vShaft = broad + fine * 0.35;

  vec3 local = vec3(vUv.x * uHalfWidth, position.yz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(local, 1.0);
}
