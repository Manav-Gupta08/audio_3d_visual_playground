// Analytic studio lighting for dark, polished surfaces: a soft overhead key,
// a vertical strip light and a two-tone rim. Cheaper than an environment map
// and it always follows the active palette.
float fresnel(vec3 normal, vec3 view, float power) {
  return pow(1.0 - clamp(dot(normal, view), 0.0, 1.0), power);
}

vec3 studio(vec3 normal, vec3 view, vec3 accent, vec3 secondary, vec3 deep) {
  vec3 reflected = reflect(-view, normal);

  float key = smoothstep(0.72, 0.98, dot(reflected, normalize(vec3(-0.45, 0.8, 0.4))));
  float strip = exp(-pow((reflected.x - 0.62) * 7.0, 2.0)) * smoothstep(-0.5, 0.5, reflected.y);
  float rim = fresnel(normal, view, 3.0);
  float sky = normal.y * 0.5 + 0.5;

  vec3 color = deep * (0.8 + sky * 2.2);
  color += vec3(0.62, 0.66, 0.74) * key * 0.5;
  color += mix(secondary, vec3(1.0), 0.35) * strip * 0.22;
  color += mix(accent, secondary, smoothstep(-0.4, 0.9, normal.x)) * rim * 0.9;
  return color;
}
