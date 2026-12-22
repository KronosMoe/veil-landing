import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Color,
  DataTexture,
  LinearFilter,
  MathUtils,
  NeutralToneMapping,
  PCFShadowMap,
  Plane,
  RedFormat,
  SRGBColorSpace,
  TextureLoader,
  VideoTexture,
  type DirectionalLight,
  type PerspectiveCamera,
  Vector3,
  type Texture,
} from 'three'
import { INBOX } from '@/content/site'
import { INBOX_TH } from '@/content/site-th'
import { useLanguage } from '@/hooks/use-language'
import { useTheme } from '@/hooks/use-theme'
import { clamp, heroPose, phase, PINNED, trackProgress } from '../choreography'
import { createTrail } from '../trail'
import { createAnchor, type Anchor, type Pulse } from './anchor'
import { createGeometry, createMaterials, createStudio, FONT } from './kit'
import { createGlyph, drawScreen, SCREEN_GRID } from './matrix'
import { Lamp, SignalField, type Wave } from './light'
import { Cable, PrivateLink, SignalPanel, Vault } from './objects'
import Pager, { type PagerPose } from './pager'

const FOV = 26
const roomy = window.matchMedia(PINNED)
const { damp } = MathUtils
const white = new Color('#fff')

type Pointer = { x: number; y: number }

/** Keeps one world unit equal to one CSS pixel at z = 0, so an object can sit exactly on a DOM box. */
function Rig({ pulse, lean, onSlow }: { pulse: RefObject<Pulse>; lean: RefObject<Pointer>; onSlow: () => void }) {
  const invalidate = useThree((state) => state.invalidate)
  const gl = useThree((state) => state.gl)
  const light = useRef<DirectionalLight>(null)
  const timer = useRef<number | undefined>(undefined)
  const slow = useRef(0)
  const last = useRef(0)

  useLayoutEffect(() => {
    const draw = () => {
      if (!document.hidden) invalidate()
    }
    const main = gl.domElement.closest('main')
    const resize = new ResizeObserver(draw)
    if (main) resize.observe(main)
    window.addEventListener('scroll', draw, { passive: true })
    document.addEventListener('visibilitychange', draw)
    return () => {
      clearTimeout(timer.current)
      resize.disconnect()
      window.removeEventListener('scroll', draw)
      document.removeEventListener('visibilitychange', draw)
    }
  }, [gl, invalidate])

  // Runs before every object, which then reports whether it needs another frame.
  useFrame(({ camera, size, viewport, setDpr }) => {
    const lens = camera as PerspectiveCamera
    const distance = size.height / 2 / Math.tan((FOV * Math.PI) / 360)
    if (lens.position.z !== distance) {
      lens.position.z = distance
      lens.near = distance * 0.2
      lens.far = distance * 2.4
      lens.updateProjectionMatrix()
      if (light.current) {
        const reach = Math.max(size.width, size.height) * 0.75
        Object.assign(light.current.shadow.camera, {
          left: -reach,
          right: reach,
          top: reach,
          bottom: -reach,
          near: 10,
          far: distance * 2,
        })
        light.current.shadow.camera.updateProjectionMatrix()
      }
    }
    // The key light follows the pointer, so highlights and shadows roll across the housing.
    light.current?.position.set(
      size.width * (-0.32 + lean.current.x * 0.34),
      size.height * (0.85 - lean.current.y * 0.3),
      distance * 0.62,
    )
    const now = performance.now()
    const delta = now - last.current
    last.current = now
    // Idle gaps in demand rendering say nothing about the GPU. Drop resolution first, then retire.
    slow.current = delta > 85 && delta < 600 ? slow.current + 1 : Math.max(0, slow.current - 1)
    if (slow.current > 14 && viewport.dpr > 1) {
      slow.current = 0
      setDpr(1)
    } else if (slow.current > 30) onSlow()
    pulse.current.ambient = false
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      if (pulse.current.ambient && !document.hidden) invalidate()
    }, 30)
  }, -2)

  return (
    <directionalLight
      ref={light}
      intensity={1.9}
      castShadow
      shadow-mapSize={[1536, 1536]}
      shadow-bias={-0.0006}
      shadow-normalBias={1.2}
      shadow-radius={5}
    />
  )
}

/** The recording already playing in the DOM stage, reused as the picture on the device display. */
function createPicture(theme: string, onLoad: () => void) {
  let texture: Texture = new TextureLoader().load(`/showcase/hero-${theme}.webp`, onLoad)
  texture.colorSpace = SRGBColorSpace
  const poster = texture
  let video: HTMLVideoElement | null = null
  return {
    read() {
      if (!video?.isConnected) {
        video = document.querySelector<HTMLVideoElement>('[data-object="hero-stage"] video')
        if (texture !== poster) texture.dispose()
        texture = poster
      }
      if (video && texture === poster && video.readyState >= 2 && video.currentSrc.includes(theme)) {
        texture = new VideoTexture(video)
        texture.colorSpace = SRGBColorSpace
      }
      return (texture.image as { width?: number } | undefined) ? texture : null
    },
    dispose() {
      texture.dispose()
      poster.dispose()
    },
  }
}

function createBrush(small: boolean) {
  const [w, h] = small ? [96, 80] : [192, 112]
  const brush = createTrail(w, h)
  const texture = new DataTexture(brush.pixels, w, h, RedFormat)
  texture.minFilter = texture.magFilter = LinearFilter
  texture.needsUpdate = true
  return { brush, texture }
}

function Objects({
  small,
  dark,
  pulse,
  lean,
}: {
  small: boolean
  dark: boolean
  pulse: RefObject<Pulse>
  lean: RefObject<Pointer>
}) {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)
  const invalidate = useThree((state) => state.invalidate)
  const { t } = useLanguage()
  const label = t(INBOX_TH, INBOX).points[0].label
  const geometry = useMemo(() => createGeometry(small), [small])
  const { brush, texture: trail } = useMemo(() => createBrush(small), [small])
  const materials = useMemo(() => createMaterials(dark, trail), [dark, trail])
  const screen = useMemo(() => createGlyph(...SCREEN_GRID, drawScreen), [])
  const words = useMemo(() => {
    let width = 0
    const glyph = createGlyph(320, 32, (pen) => {
      pen.fillStyle = '#f00'
      pen.font = `600 17px ${FONT}`
      pen.fillText(label, 2, 22)
      width = Math.ceil(pen.measureText(label).width) + 2
    })
    return { ...glyph, width: () => width }
  }, [label])
  const picture = useMemo(() => createPicture(dark ? 'dark' : 'light', invalidate), [dark, invalidate])
  const floor = useMemo(() => new Plane(new Vector3(0, 1, 0), 0), [])
  const pointer = useRef<Pointer>({ x: 0, y: 0 })
  const started = useRef(0)

  useEffect(() => {
    const studio = createStudio(gl, dark)
    scene.environment = studio
    scene.environmentIntensity = dark ? 0.85 : 0.72
    invalidate()
    return () => studio.dispose()
  }, [gl, scene, dark, invalidate])

  // Canvas text drawn before the font arrives would use the fallback face.
  useEffect(() => {
    let current = true
    void document.fonts.ready.then(() => {
      if (!current) return
      screen.paint()
      words.paint()
      materials.etchedPale.print.paint()
      materials.etchedGraphite.print.paint()
      invalidate()
    })
    return () => {
      current = false
    }
  }, [screen, words, materials, invalidate])

  useEffect(
    () => () => {
      Object.values(geometry).forEach((item) => item.dispose())
    },
    [geometry],
  )
  useEffect(() => () => picture.dispose(), [picture])
  useEffect(() => {
    gl.clippingPlanes = [floor]
  }, [gl, floor])

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('.hero-scene')
    if (!hero) return
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const box = hero.getBoundingClientRect()
      const at = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height }
      brush.paint(at)
      pointer.current = { x: at.x * 2 - 1, y: at.y * 2 - 1 }
      invalidate()
    }
    const leave = () => {
      brush.lift()
      pointer.current = { x: 0, y: 0 }
      invalidate()
    }
    hero.addEventListener('pointermove', move, { passive: true })
    hero.addEventListener('pointerleave', leave)
    return () => {
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
    }
  }, [brush, invalidate])

  const read = useMemo(
    () => ({
      track: createAnchor('hero-track'),
      frame: createAnchor('hero-scene'),
      rest: createAnchor('hero-rest'),
      stage: createAnchor('hero-stage'),
      one: createAnchor('private-one'),
      two: createAnchor('private-two'),
      closing: createAnchor('closing'),
    }),
    [],
  )

  useFrame(({ size, viewport }, delta) => {
    const step = Math.min(delta, 0.05)
    lean.current.x = damp(lean.current.x, pointer.current.x, 7, step)
    lean.current.y = damp(lean.current.y, pointer.current.y, 7, step)
    if (Math.abs(lean.current.x - pointer.current.x) + Math.abs(lean.current.y - pointer.current.y) > 0.002)
      pulse.current.ambient = true
    if (brush.advance(step)) {
      trail.needsUpdate = true
      pulse.current.ambient = true
    }
    if (!started.current) started.current = performance.now()
    // The device ends full-bleed. Cut it at the foot of the hero so it scrolls away with its section.
    const track = read.track(size.width, size.height)
    floor.constant = track?.onScreen ? track.y + track.height / 2 : 1e6
    const frame = read.frame(size.width, size.height)
    if (!frame) return
    // The scale lives in x, so the shader needs one uniform for both height and density.
    materials.reveal.trailFrame.value.set(frame.left, frame.top, frame.width, frame.height)
    materials.reveal.screenSize.value.set(viewport.dpr, size.height * viewport.dpr)
  }, -1.5)

  const hero = (width: number, height: number): PagerPose | undefined => {
    const track = read.track(width, height)
    const rest = read.rest(width, height)
    const stage = read.stage(width, height)
    if (!track?.onScreen || !rest || !stage) return
    const pinned = roomy.matches
    const progress = pinned ? trackProgress(track.top, track.height, height) : phase(-track.top / height, 0, 1.4) * 0.3
    if (!pinned && !rest.onScreen) return
    const pose = heroPose(progress, rest, stage)
    if (!pose.live) pulse.current.ambient = true
    const free = 1 - pose.settle
    const power = phase(performance.now() - started.current, 500, 1500)
    // Opening the housing lets the light of the signal inside it out.
    pulse.current.lamp = { x: pose.x, y: pose.y, z: 0, power: pose.open * power, reach: pose.scale * 80 }
    return {
      ...pose,
      screen: pinned ? pose.screen : 0,
      yaw: pose.yaw + lean.current.x * 9 * free,
      pitch: pose.pitch + lean.current.y * 6 * free,
      power,
    }
  }

  const facing = (anchor: 'one' | 'two') => (width: number, height: number) => {
    const box = read[anchor](width, height)
    if (!box?.onScreen) return
    pulse.current.ambient = true
    const side = anchor === 'one' ? 1 : -1
    const travel = clamp((height - box.top) / (height + box.height))
    const turned = phase(travel, 0.05, 0.55)
    const scale = box.width / 112
    return {
      x: box.x - 11 * scale,
      y: box.y - 5 * scale,
      scale,
      pitch: 12,
      yaw: side * (62 - turned * 32),
      roll: side * -4,
      open: 0,
    }
  }

  const closing = (width: number, height: number) => {
    const box = read.closing(width, height)
    if (!box?.onScreen) return
    pulse.current.ambient = true
    const travel = phase((height - box.top) / height, 0.1, 0.9)
    const scale = box.width / 112
    const open = (1 - travel) * 0.8
    pulse.current.lamp = { x: box.x, y: box.y, z: 0, power: open, reach: scale * 80 }
    return { x: box.x - 11 * scale, y: box.y - 5 * scale, scale, pitch: 16, yaw: -26, roll: 5, open }
  }

  // One signal leaves the device as it powers on, and another as scrolling opens it.
  const heroWave = (box: Anchor, height: number): Wave => {
    const track = read.track(box.width, height)
    const rest = read.rest(box.width, height)
    return {
      x: rest ? rest.x - box.x + box.width / 2 : 0,
      y: rest ? rest.y - box.y + box.height / 2 : 0,
      first: clamp((performance.now() - started.current - 900) / 1900),
      second: track && roomy.matches ? clamp(trackProgress(track.top, track.height, height) / 0.5) : 0,
    }
  }
  const closingWave = (box: Anchor, height: number): Wave => {
    const device = read.closing(box.width, height)
    return {
      x: device ? device.x - box.x + box.width / 2 : 0,
      y: device ? device.y - box.y + box.height / 2 : 0,
      first: clamp((height - box.top) / height),
    }
  }

  const device = { geometry, materials, glyph: screen.texture }
  return (
    <>
      <Lamp materials={materials} pulse={pulse} />
      <SignalField
        name="hero-scene"
        trail={trail}
        ink={dark ? materials.pale.color : materials.graphite.color}
        signal={materials.signal.color}
        wave={heroWave}
      />
      <SignalField name="closing-field" ink={white} signal={white} wave={closingWave} />
      <Pager {...device} finish={dark ? 'graphite' : 'pale'} reveal picture={picture.read} pose={hero} />
      <Pager {...device} finish="pale" phaseOffset={2} pose={facing('one')} />
      <Pager {...device} finish="graphite" phaseOffset={5.6} pose={facing('two')} />
      <Pager {...device} finish={dark ? 'graphite' : 'pale'} phaseOffset={1} pose={closing} />
      <PrivateLink geometry={geometry} materials={materials} pulse={pulse} />
      <SignalPanel geometry={geometry} materials={materials} pulse={pulse} words={words} />
      <Cable geometry={geometry} materials={materials} pulse={pulse} />
      <Vault geometry={geometry} materials={materials} pulse={pulse} />
    </>
  )
}

export default function Stage() {
  const theme = useTheme()
  const [retired, setRetired] = useState(false)
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null)
  const [small] = useState(() => window.innerWidth <= 960)
  const pulse = useRef<Pulse>({ ambient: false, lamp: { x: 0, y: 0, z: 0, power: 0, reach: 1 } })
  const lean = useRef<Pointer>({ x: 0, y: 0 })

  // `has-scene` swaps the CSS stand-ins for the rendered objects, and back again if the context is lost.
  useEffect(() => {
    const main = canvas?.closest('main')
    if (!canvas || !main) return
    const show = () => main.classList.add('has-scene')
    const fallback = () => main.classList.remove('has-scene')
    canvas.addEventListener('webglcontextlost', fallback)
    canvas.addEventListener('webglcontextrestored', show)
    show()
    return () => {
      fallback()
      canvas.removeEventListener('webglcontextlost', fallback)
      canvas.removeEventListener('webglcontextrestored', show)
    }
  }, [canvas])

  if (retired) return null
  return (
    <Canvas
      style={{ pointerEvents: 'none' }}
      frameloop="demand"
      dpr={small ? [1, 1.5] : [1, 1.75]}
      camera={{ fov: FOV, position: [0, 0, 1000] }}
      shadows={{ type: PCFShadowMap, enabled: !small }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power', toneMapping: NeutralToneMapping }}
      onCreated={({ gl }) => setCanvas(gl.domElement)}
    >
      <Rig pulse={pulse} lean={lean} onSlow={() => setRetired(true)} />
      <Objects small={small} dark={theme === 'dark'} pulse={pulse} lean={lean} />
    </Canvas>
  )
}
