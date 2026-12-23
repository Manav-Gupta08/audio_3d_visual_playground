uniform float uTime;
uniform float uTreble;
uniform float uIntensity;
uniform float uPresence;
uniform float uMirror;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;
varying vec3 vBox;
varying float vSeed;
varying vec3 vSize;

void main() {
  vec3 view = normalize(cameraPosition - vPositionWorld);
  vec3 color = studio(normalize(vNormalWorld), view, uAccent, uSecondary, uDeep) * 0.55;

  // Distance to the nearest vertical edge, in world units.
  float edge = min((0.5 - abs(vBox.x)) * vSize.x, (0.5 - abs(vBox.z)) * vSize.z);
  float inner = max((0.5 - abs(vBox.x)) * vSize.x, (0.5 - abs(vBox.z)) * vSize.z);
  float line = smoothstep(0.022, 0.006, inner);

  float climb = fract(vSeed * 7.0 + uTime * 0.09);
  float charge = exp(-pow((vBox.y - climb) * 6.0, 2.0));
  color += uAccent * line * (0.12 + charge * (0.8 + uTreble * uIntensity * 2.6));
  color += uAccent * exp(-abs(vPositionWorld.y) * 2.4) * 0.05 * step(edge, 1.0);

  color *= mix(1.0, 0.5, uMirror);
  float haze = exp(-max(distance(cameraPosition, vPositionWorld) - 8.0, 0.0) * 0.03);
  gl_FragColor = vec4(mix(uDeep, color, haze), uPresence);
}
