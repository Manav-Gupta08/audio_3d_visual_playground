uniform float uEnergy;
uniform float uIntensity;
uniform vec3 uAccent;
uniform vec3 uDeep;
uniform vec3 uGlowDirection;
uniform float uGlowSpread;
uniform float uGlowStrength;

varying vec3 vDirection;
varying float vDrift;

void main() {
  vec3 direction = normalize(vDirection);

  vec3 color = mix(vec3(0.0011), uDeep, smoothstep(-0.7, 0.9, direction.y + vDrift * 0.5) * 0.7);

  float facing = max(dot(direction, normalize(uGlowDirection)), 0.0);
  float glow = pow(facing, uGlowSpread) * (0.75 + vDrift * 0.5);
  color += uAccent * glow * uGlowStrength * (1.0 + uEnergy * uIntensity * 0.9);

  // Sub-LSB dither keeps the long dark gradients free of banding.
  float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 2.0 - 1.0;
  gl_FragColor = vec4(max(color + dither * 0.0012, 0.0), 1.0);
}
