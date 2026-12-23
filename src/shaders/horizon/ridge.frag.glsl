uniform float uPresence;
uniform float uTreble;
uniform float uIntensity;
uniform float uHaze;
uniform float uMirror;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

varying float vBelowCrest;
varying float vHeight;
varying vec3 vPositionWorld;

void main() {
  float crest = exp(-vBelowCrest * 9.0);
  // Measured in pixels, so the line keeps one weight on slopes and at distance.
  float pixel = fwidth(vBelowCrest);
  float line = 1.0 - smoothstep(pixel * 0.4, pixel * 1.8, vBelowCrest);
  float strata = smoothstep(0.86, 1.0, sin(vBelowCrest * 34.0)) * exp(-vBelowCrest * 1.6);

  vec3 color = mix(uDeep * 0.45, uAccent * 0.06 + uDeep, uHaze);
  color += mix(uAccent, uSecondary, uHaze) * (crest * 0.08 + strata * 0.05);
  color += mix(uAccent, vec3(1.0), 0.3) * line * (0.24 + uTreble * uIntensity * 0.22);
  // Mist gathers at the waterline.
  color += uAccent * exp(-abs(vPositionWorld.y) * 0.9) * 0.05;

  color *= mix(1.0, 0.55, uMirror);
  float sides = smoothstep(1.0, 0.7, abs(vPositionWorld.x) / 110.0);
  gl_FragColor = vec4(color, sides * uPresence);
}
