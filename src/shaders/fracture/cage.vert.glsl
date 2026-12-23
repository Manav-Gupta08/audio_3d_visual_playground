varying vec3 vNormalWorld;
varying vec3 vPositionWorld;

void main() {
  float expansion = 1.0 + uBass * uIntensity * 0.05 + uImpulse * 0.07;
  vec4 world = modelMatrix * vec4(position * expansion, 1.0);
  vPositionWorld = world.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
