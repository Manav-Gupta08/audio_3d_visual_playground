uniform float uTime;
uniform float uTreble;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;

void main() {
  vec3 view = normalize(cameraPosition - vPositionWorld);
  vec3 color = studio(normalize(vNormalWorld), view, uAccent, uSecondary, uDeep);
  // A plane of light sweeps through the frame.
  float sweep = exp(-pow(vPositionWorld.y * 0.9 - sin(uTime * 0.35) * 3.4, 2.0) * 1.6);
  color += uAccent * (0.08 + sweep * (0.7 + uTreble * uIntensity * 2.0));
  float depth = smoothstep(17.0, 6.0, distance(cameraPosition, vPositionWorld));
  gl_FragColor = vec4(color * (0.35 + depth * 0.65), uPresence);
}
