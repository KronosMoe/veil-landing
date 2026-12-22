import { Color, ShaderMaterial, Vector2 } from 'three'

/** A soft shadow under a rounded slab, computed rather than blurred. `span` is the mesh's own scale, if it has one. */
export function createShadow({ half = [1, 1], radius = 0, blur = 1, strength = 0 }) {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      span: { value: new Vector2(1, 1) },
      tint: { value: new Color('#0d0d0d') },
      half_: { value: new Vector2(...half) },
      radius: { value: radius },
      blur: { value: blur },
      strength: { value: strength },
    },
    vertexShader: `
      varying vec2 at;
      uniform vec2 span;
      void main() {
        at = position.xy * span;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      varying vec2 at;
      uniform vec3 tint;
      uniform vec2 half_;
      uniform float radius, blur, strength;
      void main() {
        vec2 q = abs(at) - half_ + radius;
        float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - radius;
        float fade = 1. - smoothstep(-blur * .4, blur, d);
        gl_FragColor = vec4(tint, strength * fade * fade);
      }
    `,
  })
}
