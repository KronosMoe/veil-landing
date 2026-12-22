import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  CatmullRomCurve3,
  Group,
  Mesh,
  ShaderMaterial,
  Shape,
  TubeGeometry,
  Vector2,
  Vector3,
  type BufferGeometry,
} from 'three'
import { clamp, connection, inboxPose, phase, PINNED, trackProgress } from '../choreography'
import { createAnchor, type Anchor, type Pulse } from './anchor'
import { canvasTexture, drawMark, roundedPath, slab, WALL, type Geometry, type Materials } from './kit'

const roomy = window.matchMedia(PINNED)

const inboxProgress = (panel: Anchor, track: Anchor, height: number) =>
  roomy.matches ? trackProgress(track.top, track.height, height) : clamp((height * 0.9 - panel.top) / (height * 0.75))

type ObjectProps = { geometry: Geometry; materials: Materials; pulse: RefObject<Pulse> }

/** Messages passing through every channel, as the rows they are in the app. Quiet thins them out until none is left. */
const createRows = (materials: Materials) =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      size: { value: new Vector2(1, 1) },
      time: { value: 0 },
      quiet: { value: 0 },
      row: { value: materials.hairline },
      signal: { value: materials.signal.color },
    },
    vertexShader: `
      varying vec2 at;
      void main() {
        at = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      varying vec2 at;
      uniform vec2 size;
      uniform vec3 row, signal;
      uniform float time, quiet;
      float hash(vec2 p) {
        vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973));
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float box(vec2 p, vec2 half_, float r) {
        vec2 q = abs(p) - half_ + r;
        return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
      }
      void main() {
        vec2 p = vec2(at.x, 1. - at.y) * size;
        float pitch = size.y / floor(size.y / 34. + .5);
        float line = floor(p.y / pitch);
        float u = p.x - time * mix(14., 46., hash(vec2(line, 3.))) + hash(vec2(line, 7.)) * 900.;
        float slot = floor(u / 280.);
        vec2 q = vec2(u - slot * 280., (fract(p.y / pitch) - .5) * pitch);
        float seed = hash(vec2(slot, line));
        float length_ = 60. + 130. * hash(vec2(line, slot + 5.));
        float portrait = box(q - vec2(9., 0.), vec2(9.), 5.5);
        float text = box(q - vec2(28. + length_ * .5, 0.), vec2(length_ * .5, 5.), 4.);
        float shape = 1. - smoothstep(-.7, .7, min(portrait, text));
        float here = (1. - smoothstep(seed - .1, seed + .02, quiet * 1.12)) * step(.12, seed);
        // A few of them ask for something.
        float asks = step(.93, hash(vec2(slot + 11., line)));
        gl_FragColor = vec4(mix(row, signal, asks), shape * here);
        #include <colorspace_fragment>
      }
    `,
  })

/** The Inbox panel: messages thin out until only what needs an answer is left, and the DOM names it. */
export function SignalPanel({ geometry, materials, pulse }: ObjectProps) {
  const mesh = useRef<Mesh>(null)
  const anchors = useMemo(() => [createAnchor('inbox-panel'), createAnchor('inbox-track')] as const, [])
  const material = useMemo(() => createRows(materials), [materials])
  useEffect(() => () => material.dispose(), [material])
  useFrame(({ size, clock }) => {
    if (!mesh.current) return
    const panel = anchors[0](size.width, size.height)
    const track = anchors[1](size.width, size.height)
    const progress = panel && track ? inboxProgress(panel, track, size.height) : 1
    const { quiet } = inboxPose(progress)
    mesh.current.visible = !!panel?.onScreen && quiet < 1
    if (!panel || !mesh.current.visible) return
    pulse.current.ambient = true
    const { uniforms } = material
    uniforms.size.value.set(panel.width, panel.height)
    uniforms.time.value = clock.elapsedTime
    uniforms.quiet.value = quiet
    mesh.current.position.set(panel.x, -panel.y, 0)
    mesh.current.scale.set(panel.width, panel.height, 1)
  }, -1)
  return <mesh ref={mesh} geometry={geometry.plane} material={material} visible={false} />
}

/** One message each way between two people, on the line that joins them. */
export function PrivateLink({ geometry, materials, pulse }: ObjectProps) {
  const mesh = useRef<Mesh>(null)
  const anchor = useMemo(() => createAnchor('private-link'), [])
  const material = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { time: { value: 0 }, width: { value: 1 }, signal: { value: materials.signal.color } },
        vertexShader: `
          varying vec2 at;
          void main() {
            at = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          }
        `,
        fragmentShader: `
          varying vec2 at;
          uniform float time, width;
          uniform vec3 signal;
          float run(float x, float head) {
            return smoothstep(head - 90. / width, head, x) * (1. - smoothstep(head, head + 2. / width, x));
          }
          void main() {
            float beat = fract(time * .2) * 2.;
            float there = run(at.x, beat * 1.2 - .1);
            float back = run(1. - at.x, (beat - 1.) * 1.2 - .1);
            gl_FragColor = vec4(signal, max(there, back));
            #include <colorspace_fragment>
          }
        `,
      }),
    [materials],
  )
  useEffect(() => () => material.dispose(), [material])
  useFrame(({ size, clock }) => {
    if (!mesh.current) return
    const line = anchor(size.width, size.height)
    mesh.current.visible = !!line?.onScreen
    if (!line?.onScreen) return
    pulse.current.ambient = true
    material.uniforms.time.value = clock.elapsedTime
    material.uniforms.width.value = line.width
    mesh.current.position.set(line.x, -line.y, 3 - WALL)
    mesh.current.scale.set(line.width, 3, 1)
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
        float light = .8 + .2 * max(0., dot(n, normalize(vec3(-.3, .8, .6))));
        // One message each way: it passes along the path, and nothing else crosses.
        float there = 1. - smoothstep(.0, .035, abs(along - fract(time * .16) * 1.2 + .1));
        float back = 1. - smoothstep(.0, .035, abs(1. - along - fract(time * .16 + .5) * 1.2 + .1));
        gl_FragColor = vec4(mix(color * light, core, max(there, back) * travel), 1.);
        #include <colorspace_fragment>
      }
    `,
  })

/** One line between two Spaces, with a message passing each way. The Spaces keep their distance throughout. */
export function Cable({ materials, pulse }: ObjectProps) {
  const group = useRef<Group>(null)
  const cable = useRef<Mesh>(null)
  const docks = useRef<Group>(null)
  const anchors = useMemo(() => ['space-left', 'space-right', 'space-channel'].map(createAnchor), [])
  const material = useMemo(() => {
    const next = cableMaterial()
    next.uniforms.color.value = materials.hairline
    next.uniforms.core.value = materials.signal.color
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
      const depth = 14
      const dock = slab(roundedPath(new Shape(), 0, 0, left.width, left.height, 12), depth, 1)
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
      const tube = new TubeGeometry(new CatmullRomCurve3(points, false, 'catmullrom', 0.4), 120, 1.8, 8)
      own.current = [dock, tube]
      cable.current.geometry = tube
      const [a, b] = docks.current.children as Mesh[]
      a.geometry = b.geometry = dock
      b.position.set(right.x - left.x, -(right.y - left.y), 0)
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
        <mesh material={[materials.frame, materials.edge]} />
        <mesh material={[materials.frame, materials.edge]} />
      </group>
    </group>
  )
}

/** Veils close around a core. What is inside stays inside. */
export function Vault({ geometry, materials }: ObjectProps) {
  const root = useRef<Group>(null)
  const layers = useRef<Group>(null)
  const anchor = useMemo(() => createAnchor('vault'), [])
  const gl = useThree((state) => state.gl)
  const own = useMemo(() => {
    const plate = (w: number, h: number) => slab(roundedPath(new Shape(), 0, 0, w, h, 9), 1.6, 0.3)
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
    // Clear of the page, because its layers are turned.
    root.current.position.set(box.x, -box.y, 130)
    const scale = Math.min(box.width / 118, box.height / 96)
    root.current.scale.setScalar(scale)
    root.current.rotation.set(0.32, -0.72 - open * 0.16, 0.02)
    layers.current.children.forEach((plate, i) => {
      plate.position.z = [-1.5, -1, 1, 1.5][i] * (9 + open * 17)
    })
  }, -1)
  return (
    <group ref={root} visible={false}>
      <mesh geometry={own.core} material={materials.graphite} castShadow />
      <mesh geometry={geometry.plane} scale={[30, 30, 1]} position={[0, 0, 0.1]}>
        <meshBasicMaterial map={own.print.texture} transparent depthWrite={false} />
      </mesh>
      <group ref={layers}>
        {own.plates.map((plate, i) => (
          <mesh key={plate.uuid} geometry={plate} material={materials.veil} renderOrder={i + 1} />
        ))}
      </group>
    </group>
  )
}
