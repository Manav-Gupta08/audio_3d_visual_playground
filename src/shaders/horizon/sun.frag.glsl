uniform float uTime;
uniform float uBass;
uniform float uTreble;
uniform float uPulse;
uniform float uIntensity;
uniform float uPresence;
uniform float uMirror;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

varying vec3 vLocal;
varying vec3 vNormalWorld;
varying vec3 vPositionWorld;

void main() {
  vec3 normal = normalize(vNormalWorld);
  vec3 view = normalize(cameraPosition - vPositionWorld);
  vec3 color = studio(normal, view, uAccent, uSecondary, uDeep) * 0.6;

  // Latitude cuts tighten towards the lower limb and slowly climb.
  float latitude = vLocal.y * 0.5 + 0.5;
  float cuts = pow(1.0 - latitude, 1.4) * 15.0 - uTime * 0.12;
  float width = max(fwidth(cuts), 0.02);
  float line = smoothstep(width * 1.6, width * 0.4, abs(fract(cuts) - 0.5));
  float surface = noise3(vLocal * 2.6 + vec3(0.0, uTime * 0.05, 0.0)) * 0.5 + 0.5;

  color += mix(uSecondary, uAccent, latitude) * line * surface * (0.5 + uTreble * uIntensity * 1.6);
  color += mix(uAccent, vec3(1.0), 0.35) * fresnel(normal, view, 4.0) *
    (0.7 + uBass * uIntensity * 1.1 + uPulse);

  gl_FragColor = vec4(color * mix(1.0, 0.5, uMirror), uPresence);
}
