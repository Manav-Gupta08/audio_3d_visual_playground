uniform float uTreble;
uniform float uPulse;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;
varying float vRelief;

void main() {
  vec3 normal = normalize(vNormalWorld);
  vec3 view = normalize(cameraPosition - vPositionWorld);
  vec3 color = studio(normal, view, uAccent, uSecondary, uDeep);

  // Engraved contour lines trace the relief like a topographic map.
  float contour = vRelief * 15.0;
  float width = fwidth(contour);
  float line = 1.0 - smoothstep(width * 0.6, width * 1.6, abs(fract(contour) - 0.5));
  float grazing = fresnel(normal, view, 1.5);
  color += uAccent * line * (0.07 + grazing * 0.35 + uTreble * uIntensity * 0.9);
  color += uAccent * uPulse * grazing * 0.6;

  gl_FragColor = vec4(color, uPresence);
}
