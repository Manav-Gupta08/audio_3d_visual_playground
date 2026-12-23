attribute vec3 aEdge;

varying vec3 vNormalWorld;
varying vec3 vPositionWorld;
varying vec3 vEdge;
varying float vSeed;

void main() {
  // Facets lift along their own normals, opening seams between them.
  float lift = 0.02 + uBass * uIntensity * 0.12 + uImpulse * 0.28;
  vec4 world = modelMatrix * vec4(position + normal * lift, 1.0);
  vPositionWorld = world.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  vEdge = aEdge;
  vSeed = 0.15;
  gl_Position = projectionMatrix * viewMatrix * world;
}
