uniform float uTime;
uniform float uBass;
uniform float uIntensity;

// Bright, connected lines where refracted light converges.
float caustics(vec2 p) {
  float t = uTime * 0.16;
  float a = noise3(vec3(p * 0.7, t));
  float b = noise3(vec3(p * 1.5 + a * 1.4, t * 1.3 + 5.0));
  return pow(clamp(1.0 - abs(b) * 2.4, 0.0, 1.0), 4.0);
}

// Long swells whose height follows the low end.
float swell(vec2 p) {
  float t = uTime * 0.35;
  float bass = uBass * uIntensity;
  return sin(p.x * 0.45 + t) * 0.18 + sin(p.y * 0.38 - t * 1.2 + p.x * 0.2) * (0.16 + bass * 0.5) +
    noise3(vec3(p * 0.35, t * 0.6)) * 0.4;
}
