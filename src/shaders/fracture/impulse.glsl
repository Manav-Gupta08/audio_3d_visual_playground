uniform float uTime;
uniform float uBass;
uniform float uIntensity;
uniform float uImpulse;

mat3 rotation(vec3 axis, float angle) {
  float s = sin(angle);
  float c = cos(angle);
  vec3 a = axis * (1.0 - c);
  return mat3(
    a.x * axis.x + c, a.x * axis.y + s * axis.z, a.x * axis.z - s * axis.y,
    a.y * axis.x - s * axis.z, a.y * axis.y + c, a.y * axis.z + s * axis.x,
    a.z * axis.x + s * axis.y, a.z * axis.y - s * axis.x, a.z * axis.z + c
  );
}
