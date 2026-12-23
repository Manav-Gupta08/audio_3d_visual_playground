uniform float uTreble;
uniform float uBeat;
uniform float uPulse;
uniform float uIntensity;
uniform float uPresence;
uniform float uOpacity;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;
varying vec3 vEdge;
varying float vSeed;

void main() {
  vec3 normal = normalize(vNormalWorld);
  vec3 view = normalize(cameraPosition - vPositionWorld);
  if (!gl_FrontFacing) normal = -normal;

  vec3 color = studio(normal, view, uAccent, uSecondary, uDeep);

  // Barycentric distance gives edges of constant screen width at any scale.
  vec3 width = fwidth(vEdge);
  vec3 lines = smoothstep(width * 0.4, width * 1.7, vEdge);
  float edge = 1.0 - min(lines.x, min(lines.y, lines.z));
  float bevel = 1.0 - smoothstep(0.0, 0.16, min(vEdge.x, min(vEdge.y, vEdge.z)));

  float detail = uTreble * uIntensity;
  vec3 hue = mix(uAccent, uSecondary, vSeed);
  color += hue * edge * (0.55 + detail * 2.6 + uBeat * uIntensity * 0.9 + uPulse * 1.5);
  color += hue * bevel * (0.05 + detail * 0.3);

  gl_FragColor = vec4(color, max(uOpacity, edge) * uPresence);
}
