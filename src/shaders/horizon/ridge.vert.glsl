uniform sampler2D uSpectrum;
uniform float uIntensity;
uniform float uTime;
uniform float uPhase;
uniform float uScale;

varying float vBelowCrest;
varying float vHeight;
varying vec3 vPositionWorld;

// `position.x` runs along the ridge from -1 to 1; `position.y` is 0 at the
// waterline and 1 at the crest.
void main() {
  float x = position.x * 7.0 + uPhase * 13.0;
  float slow = uTime * 0.012;
  float shape = 0.0;
  float amplitude = 0.55;
  vec2 q = vec2(x * 0.55, uPhase * 5.0 + slow);
  for (int octave = 0; octave < 5; octave++) {
    float n = noise3(vec3(q, 1.0));
    shape += (1.0 - sqrt(n * n + 0.002) * 2.0) * amplitude;
    q = q * 2.1 + 3.7;
    amplitude *= 0.45;
  }

  // Lows lift the centre of the range and highs the far shoulders.
  float frequency = abs(position.x);
  float level = 0.0;
  for (int tap = -2; tap <= 2; tap++) {
    level += texture2D(uSpectrum, vec2(0.04 + frequency * 0.85 + float(tap) * 0.022, 0.5)).r * 0.2;
  }
  float lifted = shape * (0.75 + level * uIntensity * 1.15);

  // A valley keeps the centre open for the sun.
  float valley = mix(0.3, 1.0, smoothstep(0.02, 0.4, frequency));
  float height = max(lifted, 0.04) * valley * uScale;

  vec3 local = vec3(position.x, position.y * height, 0.0);
  vec4 world = modelMatrix * vec4(local, 1.0);
  vPositionWorld = world.xyz;
  vBelowCrest = (1.0 - position.y) * height;
  vHeight = height;
  gl_Position = projectionMatrix * viewMatrix * world;
}
