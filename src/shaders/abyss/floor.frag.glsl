uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

varying vec3 vPositionWorld;
varying float vDepth;

void main() {
  float light = caustics(vPositionWorld.xz * 0.8 + 11.0);
  float relief = noise3(vec3(vPositionWorld.xz * 1.6, 2.0));
  float pool = exp(-dot(vPositionWorld.xz * 0.12, vPositionWorld.xz * 0.12));
  float haze = exp(-vDepth * 0.075);
  vec3 color = uDeep * (1.2 + relief) + uSecondary * 0.02;
  color += uAccent * light * pool * 0.2;
  // Fades out before the edge of the plane can be seen.
  float edge = smoothstep(26.0, 12.0, length(vPositionWorld.xz));
  gl_FragColor = vec4(color, haze * 1.4 * edge * uPresence);
}
