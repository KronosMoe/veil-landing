import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Matrix4, type Group, type InstancedMesh, type Mesh, type ShaderMaterial, type Texture } from 'three'
import { DEVICE } from '../choreography'
import { BUTTON, GRILLE, type Finish, type Geometry, type Materials } from './kit'
import { createMatrix } from './matrix'
import { createShadow } from './shadow'

export type PagerPose = {
  x: number
  y: number
  scale: number
  pitch: number
  yaw: number
  roll: number
  open: number
  screen?: number
  power?: number
  /** 1 once the device fills the scene and has nothing left to cast a shadow on. */
  settle?: number
  /** How far the front cover has come off towards the reader, in device units. */
  lift?: number
  /** How far the lifted cover is lowered, in device units, so its opening stays around the display. */
  drop?: number
}

const rad = Math.PI / 180
const { screenX, screenY } = DEVICE

function layGrille(mesh: InstancedMesh | null) {
  if (!mesh) return
  const at = new Matrix4()
  for (let i = 0; i < GRILLE.columns * GRILLE.rows; i++) {
    const column = (i % GRILLE.columns) - (GRILLE.columns - 1) / 2
    const row = Math.floor(i / GRILLE.columns) - (GRILLE.rows - 1) / 2
    mesh.setMatrixAt(i, at.makeTranslation(GRILLE.x + column * GRILLE.pitch, GRILLE.y + row * GRILLE.pitch, 0.6))
  }
  mesh.instanceMatrix.needsUpdate = true
}

/** A communication device in six layers, posed around the centre of its own display. */
export default function Pager({
  geometry,
  materials,
  glyph,
  finish,
  reveal = false,
  phaseOffset = 0,
  picture,
  pose,
}: {
  geometry: Geometry
  materials: Materials
  glyph: Texture
  finish: Finish
  /** Uses the shell that opens under the pointer. */
  reveal?: boolean
  phaseOffset?: number
  picture?: () => Texture | null
  pose: (width: number, height: number) => PagerPose | undefined
}) {
  const root = useRef<Group>(null)
  const back = useRef<Group>(null)
  const board = useRef<Mesh>(null)
  const face = useRef<Group>(null)
  const keys = useRef<Group>(null)
  const lens = useRef<Mesh>(null)
  const matrix = useMemo(() => createMatrix(glyph, materials.dark), [glyph, materials.dark])
  useEffect(() => () => matrix.dispose(), [matrix])
  const shadow = useMemo(() => createShadow({ half: [46, 28], radius: 9, blur: 18 }), [])
  useEffect(() => () => shadow.dispose(), [shadow])
  const shell = reveal ? materials.hero : materials[finish]
  const grille = materials[finish]
  const glass = useMemo(() => materials.smoke.clone(), [materials])
  useEffect(() => () => glass.dispose(), [glass])
  const etched = finish === 'pale' ? materials.etchedPale : materials.etchedGraphite

  useFrame(({ size, clock }) => {
    const group = root.current
    if (!group || !back.current || !board.current || !face.current || !keys.current || !lens.current) return
    const next = pose(size.width, size.height)
    group.visible = !!next
    if (!next) return
    group.position.set(next.x, -next.y, 0)
    group.rotation.set(next.pitch * rad, next.yaw * rad, next.roll * rad)
    group.scale.setScalar(next.scale)
    back.current.position.z = -14 - next.open * 40
    board.current.position.z = -1.6 - next.open * 20
    const lift = next.lift ?? 0
    const drop = next.drop ?? 0
    face.current.position.set(0, -drop, -1 + next.open * 22 + lift)
    keys.current.position.set(0, -drop, next.open * 34 + lift * 1.12)
    lens.current.position.set(0, -drop, 1.3 + next.open * 44 + lift)
    const { uniforms } = matrix as ShaderMaterial
    uniforms.time.value = clock.elapsedTime + phaseOffset
    uniforms.label.value = next.power ?? 1
    uniforms.screen.value = next.screen ?? 0
    if (picture) uniforms.picture.value = picture()
    if (!uniforms.picture.value) uniforms.screen.value = 0
    shadow.uniforms.strength.value = (materials.dark ? 0.5 : 0.16) * (1 - (next.settle ?? 0))
    // The glass clears as the recording comes up behind it.
    glass.opacity = materials.smoke.opacity * (1 - uniforms.screen.value)
  }, -1)

  return (
    <group ref={root} visible={false}>
      <group position={[-screenX, -screenY, 0]}>
        <mesh geometry={geometry.shadow} material={shadow} position={[-20, -28, -58]} renderOrder={-1} />
        <group ref={back}>
          <mesh geometry={geometry.back} material={shell} castShadow receiveShadow />
          <mesh geometry={geometry.clip} material={materials.inset} position={[8, 0, -2.4]} />
          <mesh geometry={geometry.top} material={materials.inset} position={[36, 27, 8.6]} castShadow />
        </group>
        <mesh ref={board} geometry={geometry.board} material={materials.board} castShadow receiveShadow />
        <group ref={face}>
          <mesh geometry={geometry.face} material={shell} castShadow receiveShadow />
          <instancedMesh
            ref={layGrille}
            args={[geometry.grille, grille, GRILLE.columns * GRILLE.rows]}
            castShadow
            receiveShadow
          />
          <mesh
            geometry={geometry.plane}
            material={etched.material}
            position={[-34.5, -22.4, 5.04]}
            scale={[19.2, 7.2, 1]}
          />
          <mesh geometry={geometry.key} material={materials.inset} position={[1, -22.4, 4.6]} castShadow />
          <mesh geometry={geometry.key} material={materials.inset} position={[12, -22.4, 4.6]} castShadow />
        </group>
        <group ref={keys}>
          <mesh
            geometry={geometry.button}
            material={materials.signal}
            position={[BUTTON.x, BUTTON.y, 3.2]}
            castShadow
          />
        </group>
      </group>
      {/* The display carries the pose, so it never moves against the DOM stage. */}
      <mesh
        geometry={geometry.lens}
        material={materials.inset}
        position={[0, 0, -1.3]}
        scale={[1.05, 1.07, 1]}
        receiveShadow
      />
      <mesh geometry={geometry.screen} material={matrix} />
      <mesh ref={lens} geometry={geometry.lens} material={glass} renderOrder={2} />
    </group>
  )
}
