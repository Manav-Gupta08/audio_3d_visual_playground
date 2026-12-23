varying vec3 vLocal;
varying vec3 vNormalWorld;
varying vec3 vPositionWorld;

void main() {
  vLocal = position;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vPositionWorld = world.xyz;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
