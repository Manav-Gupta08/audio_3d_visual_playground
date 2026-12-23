uniform float uTreble;
uniform float uBeat;
uniform float uPulse;
uniform float uIntensity;
uniform float uPresence;
uniform float uOpacity;
uniform float uFocus;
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
  vec3 lines = smoothstep(width * 0.25, width * 1.15, vEdge);
  float edge = 1.0 - min(lines.x, min(lines.y, lines.z));
  float bevel = 1.0 - smoothstep(0.0, 0.16, min(vEdge.x, min(vEdge.y, vEdge.z)));

  // Only facets turned towards the light carry a bright edge, so the eye gets
  // a few crisp lines instead of an even wireframe.
  float lit = pow(max(dot(normal, normalize(vec3(-0.5, 0.7, 0.55))), 0.0), 2.0);
  // Relative to the focus distance, so it holds however far the camera steps back.
  float haze = smoothstep(6.5, -3.0, distance(cameraPosition, vPositionWorld) - uFocus);

  float detail = uTreble * uIntensity;
  vec3 hue = mix(uAccent, uSecondary, vSeed);
  color += hue * edge * (0.1 + lit * 0.75 + (0.15 + lit) * (detail * 1.7 + uBeat * uIntensity * 0.6) + uPulse);
  color += hue * bevel * lit * (0.06 + detail * 0.25);

  color *= 0.25 + haze * 0.75;

  gl_FragColor = vec4(color, max(uOpacity, edge) * uPresence);
}
