import { Color, ShaderMaterial } from 'three'

/** A soft contact shadow for a rounded slab, computed rather than blurred. Units match the device. */
export function createShadow() {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { tint: { value: new Color('#000') }, strength: { value: 0 } },
    vertexShader: `
      varying vec2 at;
      void main() {
        at = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      varying vec2 at;
      uniform vec3 tint;
      uniform float strength;
      void main() {
        vec2 q = abs(at) - vec2(38., 20.);
        float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.);
        float fade = 1. - smoothstep(-6., 40., d);
        gl_FragColor = vec4(tint, strength * fade * fade);
      }
    `,
  })
}
