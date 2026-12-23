uniform float uTime;
uniform float uBeat;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;
varying float vLocalHeight;
varying float vPhase;

void main() {
  vec3 view = normalize(cameraPosition - vPositionWorld);
  vec3 color = studio(normalize(vNormalWorld), view, uAccent, uSecondary, uDeep) * 0.7;
  float band = smoothstep(0.03, 0.015, abs(vLocalHeight));
  float lamp = 0.45 + 0.35 * sin(uTime * 0.8 + vPhase * 20.0) + uBeat * uIntensity * 1.6;
  color += mix(uAccent, vec3(1.0), 0.3) * band * max(lamp, 0.0) * 1.5;
  float haze = exp(-distance(cameraPosition, vPositionWorld) * 0.035);
  gl_FragColor = vec4(color * haze, uPresence);
}
