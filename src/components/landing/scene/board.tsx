import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Mesh,
  ShaderMaterial,
  ShadowMaterial,
} from 'three'
import { createAnchor, type Anchor, type Pulse } from './anchor'
import { WALL, type Geometry, type Materials } from './kit'
import { corners, layRoute, levelAt, pointAt, reachAt, ribbon, type Layout, type Route } from './route'

const { damp } = MathUtils

/** A hairline, and the short Vermilion run that travels along it. */
function createLine(materials: Materials) {
  return new ShaderMaterial({
    side: DoubleSide,
    transparent: true,
    depthWrite: false,
    uniforms: {
      hairline: { value: materials.hairline },
      signal: { value: materials.signal.color },
      reach: { value: 0 },
      show: { value: 0 },
    },
    vertexShader: `
      attribute vec2 edge;
      varying float along, side;
      void main() {
        along = edge.x;
        side = edge.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      uniform vec3 hairline, signal;
      uniform float reach, show;
      varying float along, side;
      void main() {
        float run = smoothstep(reach - 260., reach, along) * (1. - smoothstep(reach - 1., reach + 1., along));
        float soft = fwidth(side);
        float wide = mix(.34, 1. - soft, step(.01, run));
        float alpha = 1. - smoothstep(wide, wide + soft, abs(side));
        gl_FragColor = vec4(mix(hairline, signal, run), alpha * show);
        #include <colorspace_fragment>
      }
    `,
  })
}

function ribbons(parts: ReturnType<typeof ribbon>[]) {
  const vertices: number[] = []
  const edges: number[] = []
  const index: number[] = []
  for (const part of parts) {
    const base = vertices.length / 3
    for (let i = 0; i < part.vertices.length; i += 2) vertices.push(part.vertices[i], part.vertices[i + 1], 0)
    edges.push(...part.edges)
    index.push(...part.index.map((i) => i + base))
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('edge', new Float32BufferAttribute(edges, 2))
  geometry.setIndex(index)
  return geometry
}

/** The page's surface. CSS colours it; the canvas only adds the shadows that fall on it and the line across it. */
export function Board({
  geometry,
  materials,
  pulse,
  depth,
}: {
  geometry: Geometry
  materials: Materials
  pulse: RefObject<Pulse>
  /** Distance behind the page. It is far away while a whole pager is on screen. */
  depth: (height: number) => number
}) {
  const plane = useRef<Mesh>(null)
  const page = useRef<Group>(null)
  const line = useRef<Mesh>(null)
  const canvas = useThree((state) => state.gl.domElement)
  const root = useMemo(() => canvas.closest('main')!, [canvas])
  const shade = useMemo(() => new ShadowMaterial({ depthWrite: false }), [])
  const material = useMemo(() => createLine(materials), [materials])
  const route = useRef<Route | null>(null)
  const built = useRef('')
  const anchors = useMemo(
    () =>
      [
        'hero-track',
        'hero-stage',
        'space',
        'private-link',
        'bridge',
        'space-left',
        'space-right',
        'apps',
        'privacy',
        'closing-field',
        'closing',
      ].map(createAnchor),
    [],
  )
  useEffect(() => () => shade.dispose(), [shade])
  useEffect(() => () => material.dispose(), [material])
  useEffect(() => {
    const mesh = line.current
    return () => mesh?.geometry.dispose()
  }, [])

  useFrame(({ size, camera }, delta) => {
    if (!plane.current || !page.current || !line.current) return
    const { width, height } = size
    const z = -depth(height)
    const away = (camera.position.z - z) / camera.position.z
    plane.current.position.z = z
    plane.current.scale.set(width * away * 1.02, height * away * 1.02, 1)

    const scroll = -root.getBoundingClientRect().top
    const found = anchors.map((read) => read(width, height))
    if (found.some((box) => !box)) return
    const [hero, stage, space, link, bridge, left, right, apps, privacy, field, end] = found as Anchor[]
    const top = (box: Anchor) => Math.round(box.top + scroll)
    const middle = (box: Anchor) => Math.round(box.top + scroll + box.height / 2)
    const layout: Layout = {
      start: { x: Math.round(stage.left + stage.width / 2), y: Math.round(top(hero) + hero.height - height * 0.4) },
      gutter: Math.round((space.width - space.inner) / 2),
      width,
      space: top(space),
      link: middle(link),
      bridge: middle(bridge),
      apps: top(apps),
      privacy: top(privacy),
      // On a phone the device stands below the copy, so the line stays in the gutter until it is past it.
      turn: end.left < width * 0.4 ? top(end) - 20 : top(field),
      end: { x: Math.round(end.left + end.width / 2), y: middle(end) },
    }
    const key = JSON.stringify(layout)
    if (key !== built.current) {
      built.current = key
      route.current = layRoute(corners(layout), 16)
      line.current.geometry.dispose()
      // Between the two Spaces the signal takes the line that joins them.
      const [out, back] = [right, left].map((dock) =>
        levelAt(route.current!, dock.left + dock.width / 2, layout.bridge),
      )
      line.current.geometry = ribbons(
        out < back ? [ribbon(route.current, 3, 0, out), ribbon(route.current, 3, back)] : [ribbon(route.current, 3)],
      )
    }
    if (!route.current) return
    // Across the page the line stays exactly where it was laid. Down the page it keeps the parallax of its depth.
    page.current.position.set((-width / 2) * away, height / 2 + scroll, z + 1)
    page.current.scale.set(away, -1, 1)

    // The signal runs a little ahead of the reader, and crosses the page in one go when it reaches a turn.
    const { signal } = pulse.current
    shade.opacity = (materials.dark ? 0.5 : 0.12) * pulse.current.shade
    const target = reachAt(route.current, scroll + height * 0.66)
    // Arriving by a link or a reload must not replay the whole journey.
    if (Math.abs(target - signal.reach) > height * 3) signal.reach = target
    signal.reach = damp(signal.reach, target, 7, Math.min(delta, 0.05))
    if (Math.abs(signal.reach - target) > 0.5) pulse.current.ambient = true
    signal.y = pointAt(route.current, signal.reach).y
    signal.scroll = scroll
    material.uniforms.reach.value = signal.reach
    material.uniforms.show.value = MathUtils.clamp(1 - (-z - WALL) / 260, 0, 1)
  }, -1.2)

  return (
    <>
      <mesh ref={plane} geometry={geometry.plane} material={shade} receiveShadow renderOrder={-2} />
      <group ref={page}>
        <mesh ref={line} material={material} frustumCulled={false} renderOrder={-1} />
      </group>
    </>
  )
}
