precision highp sampler3D;

uniform sampler3D uVolume;
uniform float uDrift;
uniform float uTime;
uniform float uBass;
uniform float uPulse;
uniform float uIntensity;
uniform float uPresence;
uniform float uSteps;
uniform vec3 uAccent;
uniform vec3 uSecondary;

uniform vec3 uEye;

varying vec3 vRay;

const float RADIUS = 6.0;
// The cloud is a flattened sphere, so distances are measured in stretched space.
const vec3 STRETCH = vec3(1.0, 1.55, 1.0);

float cloud(vec3 p) {
  float r = length(p * STRETCH);
  if (r >= RADIUS || r <= 0.35) return 0.0;
  float angle = 1.5 / (0.6 + r * 0.45) + uDrift * 0.35;
  float s = sin(angle);
  float c = cos(angle);
  vec3 q = vec3(c * p.x - s * p.z, p.y * 1.25, s * p.x + c * p.z);

  float shape = texture(uVolume, q * 0.085 + vec3(0.0, uDrift * 0.02, 0.0)).r;
  float detail = texture(uVolume, q * 0.27 - vec3(uDrift * 0.045, 0.0, 0.0)).r;
  float density = smoothstep(0.52, 0.82, shape * 0.72 + detail * 0.42);
  return density * smoothstep(RADIUS, 2.6, r) * smoothstep(0.35, 1.3, r);
}

void main() {
  vec3 direction = normalize(vRay);
  gl_FragColor = vec4(0.0);

  // Clip the ray to the cloud, so no steps are spent on empty space.
  vec3 eye = uEye * STRETCH;
  vec3 ray = direction * STRETCH;
  float a = dot(ray, ray);
  float b = dot(eye, ray);
  float h = b * b - a * (dot(eye, eye) - RADIUS * RADIUS);
  if (h <= 0.0) return;
  float root = sqrt(h);
  float near = max((-b - root) / a, 0.0);
  float far = (-b + root) / a;
  if (far <= near) return;

  float stepSize = (far - near) / uSteps;
  // Interleaved gradient noise trades banding for fine grain.
  float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float travelled = near + stepSize * jitter;

  float bass = uBass * uIntensity;
  vec3 light = vec3(0.0);
  float transmittance = 1.0;

  for (int i = 0; i < 64; i++) {
    if (float(i) >= uSteps || transmittance < 0.03) break;
    vec3 p = uEye + direction * travelled;
    float density = cloud(p);
    if (density > 0.004) {
      float r = length(p);
      // One sample towards the core stands in for a shadow march.
      float shade = exp(-cloud(p * 0.78) * 2.2);
      float glow = (0.55 + bass * 2.4) / (0.5 + r * r * 0.5);
      // A shell of light leaves the core with every click.
      float shell = uPulse * exp(-pow((r - (1.0 - uPulse) * 6.0) * 1.4, 2.0)) * 1.4;
      vec3 hue = mix(uAccent, uSecondary, smoothstep(1.2, 4.6, r));
      vec3 lit = hue * (glow * shade + shell + 0.05) + vec3(1.0, 0.9, 0.95) * glow * shade * 0.12;

      float absorbed = 1.0 - exp(-density * stepSize * 1.5);
      light += transmittance * absorbed * lit;
      transmittance *= 1.0 - absorbed;
    }
    travelled += stepSize;
  }

  gl_FragColor = vec4(light, 1.0 - transmittance) * uPresence;
}
