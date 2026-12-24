uniform float uBass;
uniform float uPulse;
uniform float uPresence;

varying vec3 vPositionWorld;

// Slope of the water. Swells roll in from the horizon and grow with bass.
vec2 waterSlope(vec2 p) {
  float bass = uBass * uIntensity;

  float roll = cos(p.y * 0.85 - uTime * 1.5 + sin(p.x * 0.22) * 1.6);
  vec2 slope = roll * vec2(cos(p.x * 0.22) * 0.352, 0.85) * (0.012 + bass * 0.07);

  slope += cos(p.y * 1.7 + p.x * 0.6 - uTime * 2.1) * vec2(0.6, 1.7) * bass * 0.025;

  const vec2 CHOP = vec2(0.9, 2.2);
  slope += noiseSlope3(vec3(p * CHOP, uTime * 0.35)).xy * CHOP * (0.03 + bass * 0.03);

  vec2 outward = p - vec2(0.0, -2.0);
  float distance = max(length(outward), 0.001);
  float phase = distance * 3.2 - uTime * 6.0;
  float ring = (cos(phase) * 3.2 - sin(phase) * 0.22) * exp(-distance * 0.22) * uPulse;
  return slope + outward / distance * ring * 0.06;
}

void main() {
  vec3 toEye = cameraPosition - vPositionWorld;
  float range = length(toEye);
  vec3 view = toEye / range;

  // Ripples flatten with distance, which also removes shimmer near the horizon.
  float calm = 1.0 / (1.0 + range * range * 0.0035);
  vec2 slope = waterSlope(vPositionWorld.xz) * calm;
  vec3 normal = normalize(vec3(-slope.x, 1.0, -slope.y));

  vec3 reflected = reflect(-view, normal);
  vec3 color = horizonGlow(max(reflected.y, 0.0), reflected.x);
  // Near water stays dark, which keeps the brightest light at the horizon.
  color *= mix(0.22, 1.0, smoothstep(3.0, 34.0, range));
  color += uDeep * 0.5;

  // Nearly transparent when looking down, a mirror at grazing angles. The
  // mirrored objects drawn beneath show through the difference.
  float grazing = pow(1.0 - max(dot(view, normal), 0.0), 4.0);
  float opacity = mix(0.42, 0.8, grazing);
  float fog = smoothstep(18.0, 110.0, range);
  gl_FragColor = vec4(color, max(opacity, fog) * uPresence);
}
