import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Path, Shape } from 'three'
import { mix, phase } from '../choreography'
import { createAnchor, type Pulse } from './anchor'
import { createShadow } from './shadow'
import { canvasTexture, FONT, roundedPath, slab, type Geometry, type Materials } from './kit'

type PartProps = { geometry: Geometry; materials: Materials; pulse: RefObject<Pulse> }

const BASE = 200
/** The canvas and control radii from the design system, in pixels. */
const CANVAS = 12
const CONTROL = 8

function createFrame(rim: number, small: boolean) {
  const shape = roundedPath(new Shape(), 0, 0, BASE + rim * 2, BASE + rim * 2, CANVAS + rim)
  shape.holes.push(roundedPath(new Path(), 0, 0, BASE - 2, BASE - 2, CANVAS - 1))
  return slab(shape, 9, 1, small)
}

/** Resizes a frame by moving its four corners, so the rim and the radii never stretch. */
function fit(mesh: Mesh, source: Float32Array, width: number, height: number) {
  const { position } = mesh.geometry.attributes
  const [dx, dy] = [(width - BASE) / 2, (height - BASE) / 2]
  for (let i = 0; i < position.count; i++) {
    const [x, y] = [source[i * 3], source[i * 3 + 1]]
    position.setXY(i, x + Math.sign(x) * dx, y + Math.sign(y) * dy)
  }
  position.needsUpdate = true
  mesh.geometry.computeBoundingSphere()
}

/**
 * The window frame around a recording: the app's own 0.75rem inset, floating over the page. The DOM draws the
 * picture. `data-finish` on the element recolours the frame, the way a theme recolours the window in the app.
 */
export function Display({
  name,
  geometry,
  materials,
  pulse,
  small,
  open,
}: PartProps & {
  name: string
  small: boolean
  /** 0 to 1, for a canvas that slides open. */
  open?: (height: number) => number
}) {
  const group = useRef<Group>(null)
  const frame = useRef<Mesh>(null)
  const inside = useRef<Mesh>(null)
  const anchor = useMemo(() => createAnchor(name), [name])
  const shape = useMemo(() => createFrame(small ? 6 : 12, small), [small])
  const source = useMemo(() => new Float32Array(shape.attributes.position.array), [shape])
  const shell = useMemo(() => materials.frame.clone(), [materials])
  const shade = useMemo(
    () => createShadow({ radius: CANVAS, blur: 30, strength: materials.dark ? 0.6 : 0.16 }),
    [materials.dark],
  )
  const under = useRef<Mesh>(null)
  const color = useMemo(() => new Color(), [])
  const built = useRef('')
  useEffect(() => () => shape.dispose(), [shape])
  useEffect(() => () => shell.dispose(), [shell])
  useEffect(() => () => shade.dispose(), [shade])
  useFrame(({ size }, delta) => {
    if (!group.current || !frame.current || !inside.current || !under.current) return
    const box = anchor(size.width, size.height)
    const shown = open ? open(size.height) : 1
    group.current.visible = !!box?.onScreen && shown > 0.02
    if (!box || !group.current.visible) return
    const height = Math.max(BASE * 0.2, box.height * shown)
    const key = `${Math.round(box.width)} ${Math.round(height)}`
    if (key !== built.current) {
      built.current = key
      fit(frame.current, source, box.width, height)
      inside.current.scale.set(box.width, height, 1)
      under.current.scale.set(box.width + 120, height + 120, 1)
      shade.uniforms.span.value.set(box.width + 120, height + 120)
      shade.uniforms.half_.value.set(box.width / 2, height / 2)
    }
    group.current.position.set(box.x, -(box.top + height / 2 - size.height / 2), 0)
    const finish = box.element.dataset.finish
    color.copy(materials.frame.color)
    if (finish) color.set(finish)
    if (shell.color.equals(color)) return
    shell.color.lerp(color, 1 - Math.exp(-8 * Math.min(delta, 0.05)))
    if (Math.abs(shell.color.r - color.r) + Math.abs(shell.color.g - color.g) < 0.004) shell.color.copy(color)
    else pulse.current.ambient = true
  }, -1)
  return (
    <group ref={group} visible={false}>
      <mesh ref={under} geometry={geometry.plane} material={shade} position={[0, -12, -20]} />
      <mesh ref={frame} geometry={shape} material={[shell, materials.edge]} />
      <mesh ref={inside} geometry={geometry.plane} material={materials.canvas} position={[0, 0, -8]} />
    </group>
  )
}

/** Someone in a private chat, as the portrait and presence badge they have in the app. The two turn to each other. */
export function Portrait({
  name,
  letter,
  color,
  side,
  materials,
}: PartProps & { name: string; letter: string; color: string; side: 1 | -1 }) {
  const group = useRef<Group>(null)
  const anchor = useMemo(() => createAnchor(name), [name])
  const own = useMemo(() => {
    const tile = (size: number, depth: number) =>
      slab(roundedPath(new Shape(), 0, 0, size, size, size * 0.42), depth, depth * 0.12)
    return {
      face: tile(100, 12),
      ring: tile(38, 6),
      dot: tile(28, 6),
      fill: new MeshBasicMaterial({ color, toneMapped: false }),
      side: new MeshStandardMaterial({ color, roughness: 0.8 }),
      online: new MeshBasicMaterial({ color: '#09977a', toneMapped: false }),
      print: canvasTexture(256, 256, (pen) => {
        pen.fillStyle = '#fff'
        pen.font = `600 118px ${FONT}`
        pen.textAlign = 'center'
        pen.fillText(letter, 128, 170)
      }),
    }
  }, [letter, color])
  useEffect(() => {
    let current = true
    void document.fonts.ready.then(() => current && own.print.paint())
    return () => {
      current = false
      own.face.dispose()
      own.ring.dispose()
      own.dot.dispose()
      own.fill.dispose()
      own.side.dispose()
      own.online.dispose()
      own.print.texture.dispose()
    }
  }, [own])
  useFrame(({ size }) => {
    if (!group.current) return
    const box = anchor(size.width, size.height)
    group.current.visible = !!box?.onScreen
    if (!box?.onScreen) return
    const near = phase((size.height - box.top) / size.height, 0.1, 0.75)
    group.current.position.set(box.x, -box.y, 30)
    group.current.scale.setScalar(box.width / 100)
    group.current.rotation.set(0.1 * (1 - near), side * mix(1.1, 0.42, near), 0)
  }, -1)
  return (
    <group ref={group} visible={false}>
      <mesh geometry={own.face} material={[own.fill, own.side]} castShadow />
      <mesh position={[0, 0, 0.3]} scale={[100, 100, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={own.print.texture} transparent depthWrite={false} />
      </mesh>
      <mesh geometry={own.ring} material={materials.frame} position={[36, -36, 3]} />
      <mesh geometry={own.dot} material={own.online} position={[36, -36, 6]} />
    </group>
  )
}

/** One tile per channel type. The chosen one takes the primary fill and stays where it is. */
export function Keys({ materials }: PartProps) {
  const group = useRef<Group>(null)
  const tile = useMemo(() => slab(roundedPath(new Shape(), 0, 0, 56, 56, CONTROL), 12, 1), [])
  useEffect(() => () => tile.dispose(), [tile])
  const anchors = useMemo(() => Array.from({ length: 6 }, (_, i) => createAnchor(`key-${i}`)), [])
  useFrame(({ size }) => {
    group.current?.children.forEach((item, i) => {
      const box = anchors[i](size.width, size.height)
      item.visible = !!box?.onScreen
      if (!box?.onScreen) return
      item.position.set(box.x, -box.y, 0)
      item.scale.setScalar(box.width / 56)
      const down = box.element.dataset.down === 'true'
      ;(item as Mesh).material = down ? materials.action : [materials.frame, materials.edge]
    })
  }, -1)
  return (
    <group ref={group}>
      {anchors.map((_, i) => (
        <mesh key={i} geometry={tile} visible={false} />
      ))}
    </group>
  )
}
