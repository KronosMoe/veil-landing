import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  CatmullRomCurve3,
  Group,
  Mesh,
  ShaderMaterial,
  TubeGeometry,
  Vector3,
  type BufferGeometry,
  type Texture,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { clamp, connection, inboxPose, phase, PINNED, trackProgress } from '../choreography'
import { createAnchor, type Pulse } from './anchor'
import { canvasTexture, drawMark, type Geometry, type Materials } from './kit'
import { createMatrix } from './matrix'

const roomy = window.matchMedia(PINNED)

type ObjectProps = { geometry: Geometry; materials: Materials; pulse: RefObject<Pulse> }

export type Words = { texture: Texture; width: () => number }

/** The Inbox panel: incoming signals thin out until one Vermilion indicator is left, then it is named. */
export function SignalPanel({ geometry, materials, pulse, words }: ObjectProps & { words: Words }) {
  const mesh = useRef<Mesh>(null)
  const anchors = useMemo(() => [createAnchor('inbox-panel'), createAnchor('inbox-track')] as const, [])
  const material = useMemo(() => createMatrix('field', words.texture, materials.dark), [words, materials.dark])
  useEffect(() => () => material.dispose(), [material])
  useFrame(({ size, clock }) => {
    if (!mesh.current) return
    const panel = anchors[0](size.width, size.height)
    const track = anchors[1](size.width, size.height)
    mesh.current.visible = !!panel?.onScreen
    if (!panel?.onScreen || !track) return
    pulse.current.ambient = true
    const progress = roomy.matches
      ? trackProgress(track.top, track.height, size.height)
      : clamp((size.height * 0.9 - panel.top) / (size.height * 0.75))
    const pose = inboxPose(progress)
    const rows = 32
    const { uniforms } = material
    const columns = Math.round((panel.width / panel.height) * rows)
    // A label longer than the panel passes through it, as it would on a pager.
    const room = columns - rows
    const long = pose.label > 0 && words.width() > room
    uniforms.grid.value.set(columns, rows)
    uniforms.travel.value = long ? ((clock.elapsedTime * 16) % (words.width() + room)) - room : 0
    uniforms.time.value = clock.elapsedTime
    uniforms.quiet.value = pose.quiet
    uniforms.label.value = pose.label
    mesh.current.position.set(panel.x, -panel.y, 0)
    mesh.current.scale.set(panel.width, panel.height, 1)
  }, -1)
  return <mesh ref={mesh} geometry={geometry.plane} material={material} visible={false} />
}

/** Two rows of dots travel in opposite directions between the private devices. */
export function PrivateLink({ geometry, materials, pulse }: ObjectProps) {
  const mesh = useRef<Mesh>(null)
  const anchor = useMemo(() => createAnchor('private-link'), [])
  const material = useMemo(() => createMatrix('link', null, materials.dark), [materials.dark])
  useEffect(() => () => material.dispose(), [material])
  useFrame(({ size, clock }) => {
    if (!mesh.current) return
    const line = anchor(size.width, size.height)
    mesh.current.visible = !!line?.onScreen
    if (!line?.onScreen) return
    pulse.current.ambient = true
    material.uniforms.grid.value.set(Math.round(line.width / 12), 2)
    material.uniforms.time.value = clock.elapsedTime
    // Each signal lights the device it reaches. The shader's two directions arrive half a cycle apart.
    // The lamp stays clear of the housing, or the display glass mirrors it as a red speck.
    const beat = clock.elapsedTime * 0.44
    const arrival = Math.round(beat)
    pulse.current.lamp = {
      x: line.x + (arrival % 2 ? -0.39 : 0.39) * line.width,
      y: line.y,
      z: 18,
      // The pale housing on the left throws back far more light than the graphite one.
      power: (arrival % 2 ? 0.4 : 1.1) * (1 - phase(Math.abs(beat - arrival), 0, 0.3)),
      reach: line.width * 0.44,
    }
    // Behind the devices, so the signal leaves one housing and enters the other.
    mesh.current.position.set(line.x, -line.y, -48)
    mesh.current.scale.set(line.width, 24, 1)
  }, -1)
  return <mesh ref={mesh} geometry={geometry.plane} material={material} visible={false} />
}

const cableMaterial = () =>
  new ShaderMaterial({
    uniforms: {
      draw: { value: 0 },
      time: { value: 0 },
      travel: { value: 0 },
      color: { value: null },
      core: { value: null },
    },
    vertexShader: `
      varying float along;
      varying vec3 facing;
      void main() {
        along = uv.x;
        facing = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      uniform float draw, time, travel;
      uniform vec3 color, core;
      varying float along;
      varying vec3 facing;
      void main() {
        if (along > draw) discard;
        vec3 n = normalize(facing);
        float light = .46 + .54 * max(0., dot(n, normalize(vec3(-.3, .8, .6))));
        float shine = pow(max(0., dot(n, normalize(vec3(-.2, .75, .7)))), 24.) * .35;
        // One message each way: it passes along the path, and nothing else crosses.
        float there = 1. - smoothstep(.0, .035, abs(along - fract(time * .16) * 1.2 + .1));
        float back = 1. - smoothstep(.0, .035, abs(1. - along - fract(time * .16 + .5) * 1.2 + .1));
        gl_FragColor = vec4(mix(color * light + shine, core, max(there, back) * travel), 1.);
        #include <colorspace_fragment>
      }
    `,
  })

/** One Vermilion cable between two Space docks. The docks keep their distance throughout. */
export function Cable({ materials, pulse }: ObjectProps) {
  const group = useRef<Group>(null)
  const cable = useRef<Mesh>(null)
  const docks = useRef<Group>(null)
  const anchors = useMemo(() => ['space-left', 'space-right', 'space-channel'].map(createAnchor), [])
  const material = useMemo(() => {
    const next = cableMaterial()
    next.uniforms.color.value = materials.signal.color
    next.uniforms.core.value = materials.pale.color
    return next
  }, [materials])
  const built = useRef('')
  const own = useRef<BufferGeometry[]>([])
  useEffect(() => () => own.current.forEach((item) => item.dispose()), [])
  useEffect(() => () => material.dispose(), [material])
  useFrame(({ size, clock }) => {
    if (!group.current || !cable.current || !docks.current) return
    const [left, right, channel] = anchors.map((read) => read(size.width, size.height))
    const seen = !!left && !!right && !!channel && (left.onScreen || right.onScreen)
    group.current.visible = seen
    if (!seen) return
    pulse.current.ambient = true
    const stacked = right.top > left.top + left.height
    const key = [left.width, left.height, right.x - left.x, right.y - left.y, channel.x - left.x, channel.y - left.y]
      .map(Math.round)
      .join()
    if (key !== built.current) {
      built.current = key
      own.current.forEach((item) => item.dispose())
      const depth = 46
      const dock = new RoundedBoxGeometry(left.width, left.height, depth, 4, 12)
      // Lay the grain at the same density as on the devices, whatever shape the dock takes.
      const { position, uv } = dock.attributes
      for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / 6, position.getY(i) / 6)
      const at = (box: { x: number; y: number }, dx = 0, dy = 0) =>
        new Vector3(box.x - left.x + dx, -(box.y - left.y) + dy, -depth / 2)
      const points = stacked
        ? [at(left, 0, -left.height / 2), at(channel, 0, 0), at(right, 0, right.height / 2)]
        : [
            at(left, left.width / 2 - 2),
            at(left, left.width / 2 + 46),
            at(channel),
            at(right, -right.width / 2 - 46),
            at(right, -right.width / 2 + 2),
          ]
      const tube = new TubeGeometry(new CatmullRomCurve3(points, false, 'catmullrom', 0.4), 120, 5.5, 12)
      own.current = [dock, tube]
      cable.current.geometry = tube
      const [a, b] = docks.current.children as Mesh[]
      a.geometry = b.geometry = dock
      a.position.set(0, 0, -depth / 2)
      b.position.set(right.x - left.x, -(right.y - left.y), -depth / 2)
    }
    group.current.position.set(left.x, -left.y, 0)
    const state = connection(clamp((size.height * 0.92 - left.top) / (size.height * 0.62)))
    material.uniforms.draw.value = state.draw
    material.uniforms.travel.value = state.settle
    material.uniforms.time.value = clock.elapsedTime
  }, -1)
  return (
    <group ref={group} visible={false}>
      <mesh ref={cable} material={material} frustumCulled={false} />
      <group ref={docks}>
        <mesh material={materials.pale} receiveShadow castShadow />
        <mesh material={materials.graphite} receiveShadow castShadow />
      </group>
    </group>
  )
}

/** Smoked layers close around a core while one signal passes through them, visible only inside. */
export function Vault({ geometry, materials, pulse }: ObjectProps) {
  const root = useRef<Group>(null)
  const layers = useRef<Group>(null)
  const anchor = useMemo(() => createAnchor('vault'), [])
  const gl = useThree((state) => state.gl)
  const own = useMemo(() => {
    const plate = (w: number, h: number) => new RoundedBoxGeometry(w, h, 3, 4, 1.4)
    const print = canvasTexture(256, 256, (pen) => drawMark(pen, 40, 40, 176, '#f4f4f4'))
    return { plates: [plate(74, 74), plate(62, 62), plate(62, 62), plate(74, 74)], core: plate(44, 44), print }
  }, [])
  useEffect(
    () => () => {
      own.plates.forEach((item) => item.dispose())
      own.core.dispose()
      own.print.texture.dispose()
    },
    [own],
  )
  useFrame(({ size }) => {
    if (!root.current || !layers.current || gl.getContext().isContextLost()) return
    const box = anchor(size.width, size.height)
    root.current.visible = !!box?.onScreen
    if (!box?.onScreen) return
    const travel = clamp((size.height - box.top) / (size.height + box.height))
    const open = 1 - phase(travel, 0.12, 0.6)
    root.current.position.set(box.x, -box.y, 0)
    const scale = Math.min(box.width / 118, box.height / 96)
    root.current.scale.setScalar(scale)
    pulse.current.lamp = { x: box.x, y: box.y + 19 * scale, z: 6 * scale, power: 0.8, reach: scale * 26 }
    root.current.rotation.set(0.32, -0.72 - open * 0.16, 0.02)
    layers.current.children.forEach((plate, i) => {
      plate.position.z = [-1.5, -1, 1, 1.5][i] * (9 + open * 17)
    })
  }, -1)
  return (
    <group ref={root} visible={false}>
      <mesh geometry={own.core} material={materials.graphite} castShadow />
      <mesh geometry={geometry.plane} scale={[30, 30, 1]} position={[0, 0, 1.56]}>
        <meshBasicMaterial map={own.print.texture} transparent depthWrite={false} />
      </mesh>
      <mesh geometry={geometry.chip} material={materials.signal} scale={[2.2, 2.2, 88]} position={[0, -19, 0]} />
      <group ref={layers}>
        {own.plates.map((plate, i) => (
          <mesh key={plate.uuid} geometry={plate} material={materials.smoke} renderOrder={i + 1} />
        ))}
      </group>
    </group>
  )
}
