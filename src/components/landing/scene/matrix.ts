import { Color, NearestFilter, ShaderMaterial, Vector2, type Texture } from 'three'
import { canvasTexture, drawMark, FONT } from './kit'

const vertexShader = `
  varying vec2 at;
  void main() {
    at = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`

const fragmentShader = `
  varying vec2 at;
  uniform vec2 grid;
  uniform sampler2D glyph, picture;
  uniform vec2 glyphSize;
  uniform vec3 ink, glass, signal;
  uniform float time, label, screen, ghost;

  float hash(vec2 p) {
    vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  vec4 read(vec2 cell) {
    vec2 inside = step(vec2(0.), cell) * step(cell, glyphSize - 1.);
    return inside.x * inside.y * texture2D(glyph, (vec2(cell.x, glyphSize.y - 1. - cell.y) + .5) / glyphSize);
  }

  void main() {
    vec2 place = vec2(at.x, 1. - at.y) * grid;
    vec2 cell = floor(place);
    vec2 local = abs(place - cell - .5);
    float soft = clamp(fwidth(place.x), .02, .5);
    float dot = 1. - smoothstep(.4 - soft, .4 + soft, max(local.x, local.y));
    dot = mix(dot, .7, smoothstep(.32, .5, soft));
    float lit = 0., hot = 0.;

    // The mark holds, a message arrives column by column, then the mark returns.
    float beat = mod(time, 9.);
    float sweep = cell.x / grid.x * .8;
    float message = smoothstep(0., .06, (beat - 3.6) * .9 - sweep) * (1. - smoothstep(0., .06, (beat - 7.6) * .9 - sweep));
    vec4 sheet = read(cell);
    lit = mix(sheet.r, sheet.g, message);
    hot = sheet.b * message * step(.35, fract(time * 1.1));
    float edge = abs((beat - 3.6) * .9 - sweep);
    lit = max(lit, step(edge, .02) * .5);
    lit *= smoothstep(0., .1, label * 1.4 - cell.x / grid.x * .9 - hash(cell) * .3);

    vec3 off = mix(glass, ink, ghost);
    vec3 color = mix(glass, mix(mix(off, ink, clamp(lit, 0., 1.)), signal, clamp(hot, 0., 1.)), dot);
    float flip = smoothstep(0., .12, screen * 1.2 - hash(cell) * .4 - .6 * abs(at.x - .5) * 2.);
    color = mix(color, texture2D(picture, at).rgb, flip);
    gl_FragColor = vec4(color, 1.);
    #include <colorspace_fragment>
  }
`

export const SCREEN_GRID = [80, 50] as const

/** Red holds the mark, green the arriving message, blue its Vermilion indicator. */
export function drawScreen(pen: CanvasRenderingContext2D) {
  pen.globalCompositeOperation = 'lighter'
  drawMark(pen, 9, 15, 20, '#f00')
  pen.fillStyle = '#f00'
  pen.font = `600 24px ${FONT}`
  pen.fillText('veil', 31, 33)
  pen.fillStyle = '#0f0'
  for (const [x, y, w] of [
    [21, 14, 26],
    [21, 21, 48],
    [21, 28, 42],
    [21, 35, 18],
  ])
    pen.fillRect(x, y, w, 3)
  pen.fillStyle = '#00f'
  pen.fillRect(8, 14, 8, 8)
  pen.globalCompositeOperation = 'source-over'
}

export function createGlyph(width: number, height: number, draw: (pen: CanvasRenderingContext2D) => void) {
  const glyph = canvasTexture(width, height, (pen) => {
    draw(pen)
    // A segment is on or off, so remove the browser's antialiasing.
    const image = pen.getImageData(0, 0, width, height)
    const { data } = image
    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3] / 255
      for (let c = 0; c < 3; c++) data[i + c] = data[i + c] * alpha > 105 ? 255 : 0
      data[i + 3] = 255
    }
    pen.putImageData(image, 0, 0)
  })
  glyph.texture.minFilter = glyph.texture.magFilter = NearestFilter
  glyph.texture.generateMipmaps = false
  return glyph
}

/** The segmented display of a device. */
export function createMatrix(glyph: Texture, dark: boolean) {
  const css = getComputedStyle(document.documentElement)
  const token = (name: string) => new Color(css.getPropertyValue(name).trim())
  const image = glyph.image as HTMLCanvasElement
  return new ShaderMaterial({
    uniforms: {
      grid: { value: new Vector2(...SCREEN_GRID) },
      glyph: { value: glyph },
      glyphSize: { value: new Vector2(image.width, image.height) },
      picture: { value: null },
      ink: { value: token(dark ? '--color-gray-100' : '--color-gray-900') },
      glass: { value: token(dark ? '--color-gray-950' : '--color-gray-50') },
      signal: { value: token('--color-primary-500') },
      time: { value: 0 },
      label: { value: 0 },
      screen: { value: 0 },
      ghost: { value: 0.022 },
    },
    vertexShader,
    fragmentShader,
  })
}
