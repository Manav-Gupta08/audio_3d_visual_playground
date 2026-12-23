uniform float uPresence;
uniform float uTime;
uniform float uLuminance;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;

void main() {
  vec3 normal = normalize(vNormalWorld);
  vec3 view = normalize(cameraPosition - vPositionWorld);

  // A soft light drifts across the letters so flat faces still read as solid.
  vec3 light = vec3(sin(uTime * 0.13) * 3.0 - 1.0, 2.6, 4.2);
  vec3 toLight = light - vPositionWorld;
  float diffuse = max(dot(normal, normalize(toLight)), 0.0);
  float reach = 1.0 / (1.0 + dot(toLight, toLight) * 0.028);

  vec3 color = studio(normal, view, uAccent, uSecondary, uDeep);
  color += vec3(0.9, 0.92, 0.97) * diffuse * reach * uLuminance;
  gl_FragColor = vec4(color, uPresence);
}
