uniform float uEnergy;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying vec3 vPositionWorld;
varying float vDepth;

void main() {
  float light = caustics(vPositionWorld.xz * 0.55);
  float pool = exp(-dot(vPositionWorld.xz * 0.09, vPositionWorld.xz * 0.09));
  float haze = exp(-vDepth * 0.055);
  vec3 color = mix(uSecondary, uAccent, light) * (0.05 + light * 0.75);
  gl_FragColor = vec4(color * pool * haze * (0.8 + uEnergy * uIntensity * 0.9) * uPresence, 1.0);
}
