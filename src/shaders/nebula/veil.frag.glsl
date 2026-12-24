uniform sampler2D uClouds;

varying vec4 vClip;

// Four samples between texels average out the march's jitter while scaling up.
void main() {
  vec2 uv = vClip.xy / vClip.w * 0.5 + 0.5;
  vec2 reach = 0.5 / vec2(textureSize(uClouds, 0));
  gl_FragColor = 0.25 * (
    texture2D(uClouds, uv + reach) +
    texture2D(uClouds, uv - reach) +
    texture2D(uClouds, uv + vec2(reach.x, -reach.y)) +
    texture2D(uClouds, uv - vec2(reach.x, -reach.y))
  );
}
