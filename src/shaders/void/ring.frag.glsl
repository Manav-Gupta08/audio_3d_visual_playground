uniform float uTime;
uniform float uMid;
uniform float uIntensity;
uniform float uPresence;
uniform float uPhase;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

varying vec3 vLocal;
varying vec3 vNormalWorld;
varying vec3 vPositionWorld;

void main() {
  vec3 view = normalize(cameraPosition - vPositionWorld);
  vec3 color = studio(normalize(vNormalWorld), view, uAccent, uSecondary, uDeep) + 0.02;

  // A single highlight travels each ring; mids lengthen and brighten it.
  float angle = atan(vLocal.y, vLocal.x);
  float travel = 0.5 + 0.5 * cos(angle - uTime * 0.35 - uPhase);
  float mid = uMid * uIntensity;
  float arc = pow(travel, mix(36.0, 9.0, clamp(mid, 0.0, 1.0)));
  color += mix(uAccent, vec3(1.0), 0.25) * arc * (0.8 + mid * 2.2);

  gl_FragColor = vec4(color, uPresence);
}
