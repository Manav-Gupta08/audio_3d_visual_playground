varying vec3 vNormalView;
varying vec3 vViewPosition;
varying float vHeight;
varying float vAngle;

// `position` is a unit sphere; y runs from the crown (1) to the rim (-0.25).
vec3 bell(vec3 p) {
  float pull = stroke();
  float toRim = smoothstep(1.0, -0.25, p.y);
  float flare = 1.0 + toRim * (0.16 - pull * 0.34);
  float angle = atan(p.z, p.x);
  float scallop = sin(angle * 12.0) * 0.03 * smoothstep(0.4, 1.0, toRim);
  p.xz *= flare + scallop;
  p.y *= 0.82 + pull * 0.16;
  p += noise3(p * 1.4 + vec3(0.0, uTime * 0.3 + uPhase * 9.0, 0.0)) * 0.05;
  return p;
}

void main() {
  vec3 helper = abs(position.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 direction = normalize(position);
  vec3 tangent = normalize(cross(helper, direction));
  vec3 bitangent = cross(direction, tangent);
  vec3 surface = bell(position);
  vec3 alongTangent = bell(position + tangent * 0.02) - surface;
  vec3 alongBitangent = bell(position + bitangent * 0.02) - surface;

  vec4 view = modelViewMatrix * vec4(surface, 1.0);
  vNormalView = normalize(normalMatrix * cross(alongTangent, alongBitangent));
  vViewPosition = view.xyz;
  vHeight = position.y;
  vAngle = atan(position.z, position.x);
  gl_Position = projectionMatrix * view;
}
