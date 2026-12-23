varying vec3 vPositionWorld;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vPositionWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
