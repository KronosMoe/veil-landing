import {
  BackSide,
  BoxGeometry,
  CanvasTexture,
  Color,
  DataTexture,
  ExtrudeGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Path,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  Shape,
  SRGBColorSpace,
  Vector2,
  Vector4,
  type Texture,
  type WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { DEVICE } from '../choreography'

/** The official mark, from src/assets/Logo.svg. */
const MARK =
  'M141.564 288C186.246 288 206.353 256.568 225.083 251.574C243.813 246.579 255.239 259.007 270.296 250.355C285.354 241.704 284.864 224.408 279.845 205.767C274.826 187.125 265.405 156.426 262.42 145.827C259.435 135.228 254.987 114.761 244.425 75.5329C233.863 36.3045 204.486 0 141.564 0C78.6422 0 49.1374 36.3045 38.5753 75.5329C28.0132 114.761 23.565 135.228 20.5801 145.827C17.5952 156.426 8.17418 187.125 3.15509 205.767C-1.86401 224.408 -2.35369 241.704 12.7036 250.355C27.7609 259.007 39.1874 246.579 57.917 251.574C76.6465 256.568 96.8821 288 141.564 288ZM168.446 147.046C165.752 145.218 152.066 146.316 141.564 146.315C131.063 146.316 117.003 145.218 114.31 147.046C111.616 148.873 105.863 157.036 101.823 157.036C97.7833 157.036 95.5798 145.801 94.1108 143.269C92.6418 140.737 67.9136 133.279 66.3222 146.315C64.7308 159.35 81.6243 170.437 94.2332 175.553C94.2332 175.553 111.133 183.959 141.564 183.959C171.996 183.959 188.522 175.553 188.522 175.553C201.131 170.437 218.024 159.35 216.433 146.315C214.842 133.279 190.113 140.737 188.644 143.269C187.175 145.801 184.972 157.036 180.932 157.036C176.892 157.036 171.139 148.873 168.446 147.046Z'

type Draw = (pen: CanvasRenderingContext2D) => void

export function canvasTexture(width: number, height: number, draw: Draw) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const pen = canvas.getContext('2d', { willReadFrequently: true })!
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  const paint = () => {
    pen.clearRect(0, 0, width, height)
    draw(pen)
    texture.needsUpdate = true
  }
  paint()
  return { texture, paint }
}

export function drawMark(pen: CanvasRenderingContext2D, x: number, y: number, height: number, color: string) {
  pen.save()
  pen.translate(x, y)
  pen.scale(height / 288, height / 288)
  pen.fillStyle = color
  pen.fill(new Path2D(MARK), 'evenodd')
  pen.restore()
}

export const FONT = '"IBM Plex Sans Thai Looped", "IBM Plex Sans", sans-serif'

function roundedPath<T extends Path>(path: T, cx: number, cy: number, w: number, h: number, r: number) {
  const [l, t, b, e] = [cx - w / 2, cy + h / 2, cy - h / 2, cx + w / 2]
  path.moveTo(l + r, b)
  path.lineTo(e - r, b).quadraticCurveTo(e, b, e, b + r)
  path.lineTo(e, t - r).quadraticCurveTo(e, t, e - r, t)
  path.lineTo(l + r, t).quadraticCurveTo(l, t, l, t - r)
  path.lineTo(l, b + r).quadraticCurveTo(l, b, l + r, b)
  return path
}

/** Rounded at every corner, with a shoulder that seats the top key. */
function silhouette(inset = 0) {
  const [x, y] = [DEVICE.width / 2 - inset, DEVICE.height / 2 - inset]
  const r = 9 - inset
  const shape = new Shape()
  shape.moveTo(-x + r, -y)
  shape.lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r)
  shape.lineTo(x, y - 10).quadraticCurveTo(x, y - 5, x - 5, y - 5)
  shape.lineTo(23, y - 5).bezierCurveTo(19.5, y - 5, 20, y, 16.5, y)
  shape.lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r)
  shape.lineTo(-x, -y + r).quadraticCurveTo(-x, -y, -x + r, -y)
  return shape
}

export const BUTTON = { x: 33.5, y: -6.5, width: 20, height: 11 }
export const GRILLE = { x: 33.5, y: 12, columns: 7, rows: 6, pitch: 3 }
export const LENS = { width: 62, height: 41 }

function extrude(shape: Shape, depth: number, bevel: number, small: boolean) {
  return new ExtrudeGeometry(shape, {
    depth: depth - bevel * 2,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelOffset: -bevel,
    bevelSegments: small ? 2 : 4,
    curveSegments: small ? 6 : 14,
  }).translate(0, 0, bevel)
}

/** Shared by every device on the page. Built once, in device units. */
export function createGeometry(small: boolean) {
  const face = silhouette()
  const { screenX, screenY } = DEVICE
  face.holes.push(roundedPath(new Path(), screenX, screenY, LENS.width + 1, LENS.height + 1, 3.5))
  face.holes.push(roundedPath(new Path(), BUTTON.x, BUTTON.y, BUTTON.width + 1, BUTTON.height + 1, 2.6))
  const { columns, rows, pitch } = GRILLE
  face.holes.push(roundedPath(new Path(), GRILLE.x, GRILLE.y, columns * pitch + 0.8, rows * pitch + 0.8, 0.5))
  // One tile with one hole, repeated. A plate with every hole in it defeats the triangulator.
  const tile = roundedPath(new Shape(), 0, 0, pitch, pitch, 0.01)
  const pore = new Path()
  pore.absarc(0, 0, 0.98, 0, Math.PI * 2)
  tile.holes.push(pore)
  const lens = roundedPath(new Shape(), 0, 0, LENS.width, LENS.height, 3)
  const key = (w: number, h: number, d: number, r: number) => new RoundedBoxGeometry(w, h, d, small ? 2 : 4, r)
  return {
    face: extrude(face, 5, 0.55, small),
    grille: new ExtrudeGeometry(tile, { depth: 4, bevelEnabled: false, curveSegments: small ? 6 : 12 }),
    back: extrude(silhouette(), 13, 2.2, small),
    board: extrude(silhouette(3), 0.8, 0.1, true),
    lens: extrude(lens, 1.1, 0.35, small),
    screen: new PlaneGeometry(DEVICE.screenWidth, DEVICE.screenHeight),
    button: key(BUTTON.width, BUTTON.height, 5, 2),
    top: key(17, 8, 7, 1.8),
    key: key(8, 4.6, 3, 1.2),
    clip: key(26, 44, 2, 0.9),
    chip: new BoxGeometry(1, 1, 1),
    plane: new PlaneGeometry(1, 1),
    shadow: new PlaneGeometry(170, 134),
  }
}

export type Geometry = ReturnType<typeof createGeometry>

/** Lines at the 45° and 90° a board is routed in, one Vermilion trace, and the mark in place of a silkscreen. */
function drawBoard(pen: CanvasRenderingContext2D) {
  pen.fillStyle = '#1b1b1b'
  pen.fillRect(0, 0, 1024, 640)
  pen.lineWidth = 3
  pen.lineJoin = 'round'
  for (let i = 0; i < 26; i++) {
    const y = 40 + i * 22
    const x = 60 + ((i * 173) % 420)
    const drop = ((i * 37) % 5) * 22 - 44
    pen.strokeStyle = i === 12 ? '#c94b2c' : 'rgb(255 255 255 / 0.2)'
    pen.beginPath()
    pen.moveTo(x, y)
    pen.lineTo(x + 200, y)
    pen.lineTo(x + 200 + Math.abs(drop), y + drop)
    pen.lineTo(980, y + drop)
    pen.stroke()
    pen.fillStyle = i === 12 ? '#c94b2c' : '#8a8a8a'
    pen.fillRect(x - 7, y - 7, 14, 14)
  }
  drawMark(pen, 86, 470, 110, 'rgb(255 255 255 / 0.4)')
}

function grain() {
  const size = 128
  const data = new Uint8Array(size * size * 4)
  let seed = 7
  for (let i = 0; i < size * size; i++) {
    seed = (seed * 16807) % 2147483647
    data.fill(110 + (seed % 90), i * 4, i * 4 + 3)
    data[i * 4 + 3] = 255
  }
  const texture = new DataTexture(data, size, size)
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.repeat.set(0.09, 0.09)
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

/** A studio of soft boxes, so the reflections belong to this page and need no download. */
export function createStudio(gl: WebGLRenderer, dark: boolean) {
  const scene = new Scene()
  const box = new BoxGeometry()
  const ambient = dark ? 0.14 : 0.36
  const room = new Mesh(
    box,
    new MeshBasicMaterial({
      side: BackSide,
      color: new Color(ambient, ambient, ambient),
    }),
  )
  room.scale.setScalar(20)
  scene.add(room)
  const panels: [number, number, number, number, number, number, number][] = [
    [-1, 9, 3, 11, 0.2, 5, dark ? 6 : 4.6],
    [-9, 3, 4, 0.2, 7, 4, dark ? 3.4 : 1.6],
    [9, 0, 5, 0.2, 12, 1, dark ? 5 : 3],
    [3, 2, 9.5, 5, 0.5, 0.2, dark ? 2 : 2.4],
  ]
  for (const [x, y, z, w, h, d, power] of panels) {
    const panel = new Mesh(box, new MeshBasicMaterial({ color: new Color(power, power, power) }))
    panel.position.set(x, y, z)
    panel.scale.set(w, h, d)
    scene.add(panel)
  }
  const generator = new PMREMGenerator(gl)
  const { texture } = generator.fromScene(scene, 0.03)
  generator.dispose()
  box.dispose()
  return texture
}

/** Lets a pointer open the moulded shell into a perforated grille, sampled from the brush trail. */
function perforate(material: MeshStandardMaterial, trail: Texture) {
  const uniforms = {
    trail: { value: trail },
    trailFrame: { value: new Vector4(0, 0, 1, 1) },
    screenSize: { value: new Vector2(1, 1) },
  }
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 mould;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nmould = position.xy;')
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec2 mould;\nuniform sampler2D trail;\nuniform vec4 trailFrame;\nuniform vec2 screenSize;',
      )
      .replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
        vec2 brush = (vec2(gl_FragCoord.x, screenSize.y - gl_FragCoord.y) / screenSize.x - trailFrame.xy) / trailFrame.zw;
        if (all(greaterThan(brush, vec2(0.))) && all(lessThan(brush, vec2(1.)))) {
          vec2 pore = fract(vec2(mould.x + floor(mould.y / 1.5) * .75, mould.y) / 1.5) - .5;
          if (length(pore) < texture2D(trail, brush).r * .6) discard;
        }`,
      )
  }
  return uniforms
}

export type Finish = 'pale' | 'graphite'

/** Every material on the page. Colours come from the Flow ramps, so nothing here is off-palette. */
export function createMaterials(dark: boolean, trail: Texture) {
  const css = getComputedStyle(document.documentElement)
  const token = (name: string) => new Color(css.getPropertyValue(name).trim())
  const texture = grain()
  const graphite = dark ? '--color-gray-700' : '--color-gray-800'
  const shell = (finish: Finish) =>
    new MeshStandardMaterial({
      color: token(finish === 'pale' ? '--color-gray-200' : graphite),
      roughness: finish === 'pale' ? 0.62 : 0.5,
      bumpMap: texture,
      bumpScale: finish === 'pale' ? 0.5 : 0.9,
    })
  const hero = shell(dark ? 'graphite' : 'pale')
  const reveal = perforate(hero, trail)
  const board = canvasTexture(1024, 640, drawBoard)
  board.texture.repeat.set(1 / DEVICE.width, 1 / DEVICE.height)
  board.texture.offset.set(0.5, 0.5)
  const etched = (color: string) => {
    const print = canvasTexture(512, 192, (pen) => {
      drawMark(pen, 12, 34, 124, color)
      pen.fillStyle = color
      pen.font = `600 142px ${FONT}`
      pen.textBaseline = 'alphabetic'
      pen.fillText('veil', 156, 146)
    })
    return {
      print,
      material: new MeshStandardMaterial({ map: print.texture, transparent: true, roughness: 0.9, depthWrite: false }),
    }
  }
  return {
    hero,
    reveal,
    pale: shell('pale'),
    graphite: shell('graphite'),
    etchedPale: etched('#4c4c4c'),
    etchedGraphite: etched('#d5d5d5'),
    signal: new MeshStandardMaterial({
      color: token('--color-primary-500'),
      roughness: 0.42,
      bumpMap: texture,
      bumpScale: 0.3,
    }),
    inset: new MeshStandardMaterial({ color: token('--color-gray-900'), roughness: 0.8 }),
    metal: new MeshStandardMaterial({ color: token('--color-gray-400'), roughness: 0.34, metalness: 0.9 }),
    board: new MeshStandardMaterial({ map: board.texture, roughness: 0.55 }),
    smoke: new MeshPhysicalMaterial({
      color: '#0b0b0b',
      roughness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    }),
    dark,
  }
}

export type Materials = ReturnType<typeof createMaterials>
