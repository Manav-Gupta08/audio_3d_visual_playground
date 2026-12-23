uniform float uTime;
uniform float uBass;
uniform float uPulse;
uniform float uIntensity;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;
varying float vRelief;

// Broad folds are always present; bass deepens them and pulls out finer ridges.
float relief(vec3 p) {
  float bass = uBass * uIntensity;
  float folds = noise3(p * 0.95 + vec3(0.0, uTime * 0.12, uTime * 0.05));
  float fold = noise3(p * 1.7 - vec3(uTime * 0.09, 0.0, uTime * 0.07));
  // A rounded absolute value: a true crease would alias between vertices.
  float ridges = 1.0 - sqrt(fold * fold + 0.012);
  float ripple = sin(dot(p, p) * 1.5 + p.y * 9.0 - uTime * 7.0);
  return folds * (0.42 + bass * 0.45) + ridges * ridges * (0.1 + bass * 0.32) +
    ripple * uPulse * 0.035;
}

vec3 displaced(vec3 direction) {
  float radius = 1.18 + relief(direction * 1.35) + uBass * uIntensity * 0.12;
  return direction * radius;
}

void main() {
  vec3 direction = normalize(position);
  vec3 surface = displaced(direction);

  // Rebuild the normal from two nearby samples on the displaced surface.
  vec3 helper = abs(direction.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tangent = normalize(cross(helper, direction));
  vec3 bitangent = cross(direction, tangent);
  const float e = 0.012;
  vec3 alongTangent = displaced(normalize(direction + tangent * e)) - surface;
  vec3 alongBitangent = displaced(normalize(direction + bitangent * e)) - surface;
  vec3 normalLocal = normalize(cross(alongTangent, alongBitangent));

  vec4 world = modelMatrix * vec4(surface, 1.0);
  vPositionWorld = world.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normalLocal);
  vRelief = length(surface);
  gl_Position = projectionMatrix * viewMatrix * world;
}
