import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, PlaneGeometry, ShaderMaterial, Vector2, type Mesh, type PointLight, type Texture } from 'three'
import type { Materials } from './kit'
import { createAnchor, type Anchor, type Pulse } from './anchor'

/** One lamp for the whole page: whichever object is on screen carries it. A fixed light count never recompiles. */
export function Lamp({ materials, pulse }: { materials: Materials; pulse: RefObject<Pulse> }) {
  const light = useRef<PointLight>(null)
  useFrame(() => {
    if (!light.current) return
    const { x, y, z, power, reach } = pulse.current.lamp
    light.current.position.set(x, -y, z)
    light.current.intensity = power * (materials.dark ? 7 : 2.6)
    light.current.distance = reach
    // Whoever is on screen in the next frame lights it again.
    pulse.current.lamp.power = 0
  }, -0.5)
  return <pointLight ref={light} color={materials.signal.color} intensity={0} decay={0} />
}

/** Where a wave starts, in pixels from the corner of its section, and how far along each wave is from 0 to 1. */
export type Wave = { x: number; y: number; first: number; second?: number }

/**
 * The live half of the dot field. CSS prints the resting dots at the same 20px pitch, so they are there without
 * WebGL; this draws only the dots a pointer or a passing signal has raised.
 */
export function SignalField({
  name,
  trail,
  ink,
  signal,
  wave,
}: {
  name: string
  trail?: Texture
  ink: Color
  signal: Color
  wave: (box: Anchor, height: number) => Wave
}) {
  const mesh = useRef<Mesh>(null)
  const anchor = useMemo(() => createAnchor(name), [name])
  const plane = useMemo(() => new PlaneGeometry(), [])
  const material = useMemo(
    () =>
      new ShaderMaterial({
        defines: trail ? { TRAIL: 1 } : {},
        transparent: true,
        depthWrite: false,
        uniforms: {
          trail: { value: trail ?? null },
          size: { value: new Vector2(1, 1) },
          source: { value: new Vector2() },
          waves: { value: new Vector2() },
          ink: { value: ink },
          signal: { value: signal },
        },
        vertexShader: `
          varying vec2 at;
          void main() {
            at = vec2(uv.x, 1. - uv.y);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
            // The wall is behind everything, wherever its section sits.
            gl_Position.z = gl_Position.w * .9999;
          }
        `,
        fragmentShader: `
          varying vec2 at;
          uniform sampler2D trail;
          uniform vec2 size, source, waves;
          uniform vec3 ink, signal;
          float crest(float d, float t) {
            float front = t * length(size);
            return (1. - smoothstep(0., 90., abs(d - front))) * smoothstep(0., .08, t) * (1. - smoothstep(.35, .95, t));
          }
          void main() {
            vec2 place = at * size - 1.;
            vec2 cell = floor(place / 20. + .5) * 20.;
            vec2 local = abs(place - cell);
            float near = 0.;
            #ifdef TRAIL
              near = texture2D(trail, cell / size).r;
            #endif
            float d = distance(cell, source);
            float ring = max(crest(d, waves.x), crest(d, waves.y));
            float raised = max(near, ring);
            if (raised < .02) discard;
            float edge = 1. + 2.6 * raised;
            float dot = 1. - smoothstep(edge - .4, edge + .4, max(local.x, local.y));
            gl_FragColor = vec4(mix(ink, signal, step(near * .8, ring)), dot * raised * .8);
            #include <colorspace_fragment>
          }
        `,
      }),
    [trail, ink, signal],
  )
  useEffect(() => () => material.dispose(), [material])
  useEffect(() => () => plane.dispose(), [plane])
  useFrame(({ size }) => {
    if (!mesh.current) return
    const box = anchor(size.width, size.height)
    mesh.current.visible = !!box?.onScreen
    if (!box?.onScreen) return
    mesh.current.position.set(box.x, -box.y, 0)
    mesh.current.scale.set(box.width, box.height, 1)
    const { x, y, first, second = 0 } = wave(box, size.height)
    material.uniforms.size.value.set(box.width, box.height)
    material.uniforms.source.value.set(x, y)
    material.uniforms.waves.value.set(first, second)
  }, -1)
  return <mesh ref={mesh} geometry={plane} material={material} renderOrder={-2} visible={false} />
}
