uniform float uTime;
uniform float uTreble;
uniform float uEnergy;
uniform float uIntensity;
uniform vec3 uAccent;
uniform vec3 uSecondary;
uniform vec3 uDeep;

// The glowing band. The sky and the water's reflection both evaluate this, so
// they always agree. `elevation` is the sine of the angle above the horizon.
vec3 horizonGlow(float elevation, float azimuth) {
  float treble = uTreble * uIntensity;
  float height = abs(elevation);
  float core = exp(-height * 95.0);
  float band = exp(-height * 17.0);
  float veil = exp(-height * 5.0);
  float centre = exp(-azimuth * azimuth * 2.6);

  vec3 light = mix(uAccent, vec3(1.0), 0.55) * core * (0.3 + treble * 0.75);
  light += uAccent * band * (0.2 + treble * 0.32);
  light += mix(uSecondary, uDeep, 0.35) * veil * (0.06 + uEnergy * uIntensity * 0.07);
  return light * (0.18 + centre * 0.95);
}
