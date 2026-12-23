uniform float uTime;
uniform float uTreble;
uniform float uEnergy;
uniform float uPulse;
uniform float uIntensity;
uniform float uPresence;
uniform vec3 uAccent;
uniform vec3 uSecondary;

varying vec3 vNormalView;
varying vec3 vViewPosition;
varying float vHeight;
varying float vAngle;

void main() {
  float facing = abs(dot(normalize(vNormalView), normalize(-vViewPosition)));
  float rim = pow(1.0 - facing, 2.4);

  float ribs = pow(0.5 + 0.5 * cos(vAngle * 12.0), 14.0) * smoothstep(0.98, 0.3, vHeight);
  float margin = exp(-pow((vHeight + 0.22) * 9.0, 2.0));
  float organs = smoothstep(0.2, 0.8, 0.5 + 0.5 * cos(vAngle * 4.0)) *
    exp(-pow((vHeight - 0.72) * 6.0, 2.0));
  float sparks = pow(0.5 + 0.5 * sin(vAngle * 36.0 + uTime * 1.2), 10.0) * margin;

  float energy = uEnergy * uIntensity;
  vec3 color = mix(uSecondary, uAccent, rim) * (0.05 + rim * 0.75);
  color += uAccent * ribs * 0.16;
  color += mix(uAccent, vec3(1.0), 0.5) * organs * 0.22;
  color += uAccent * margin * 0.3;
  color += vec3(0.85, 1.0, 1.0) * sparks * (0.3 + uTreble * uIntensity * 3.0);
  color *= 0.7 + energy * 1.1 + uPulse * 1.2;

  gl_FragColor = vec4(color * uPresence, 1.0);
}
