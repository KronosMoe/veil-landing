import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  DataTexture,
  LinearFilter,
  MathUtils,
  NeutralToneMapping,
  PCFShadowMap,
  RedFormat,
  SRGBColorSpace,
  TextureLoader,
  VideoTexture,
  type DirectionalLight,
  type PerspectiveCamera,
  type Texture,
} from 'three'
import { useTheme } from '@/hooks/use-theme'
import { clamp, heroPose, mix, phase, PINNED, trackProgress } from '../choreography'
import { createTrail } from '../trail'
import { createAnchor, type Pulse } from './anchor'
import { createGeometry, createMaterials, createStudio, WALL } from './kit'
import { createGlyph, drawScreen, SCREEN_GRID } from './matrix'
import { Board } from './board'
import { Cable, PrivateLink, SignalPanel, Vault } from './objects'
import { Display, Keys, Portrait } from './parts'
import Pager, { type PagerPose } from './pager'

const FOV = 26
const roomy = window.matchMedia(PINNED)
/** The Space deck sticks wherever it is shown, however short the window. */
const wide = window.matchMedia('(min-width: 60.0625rem)')
const { damp } = MathUtils

type Pointer = { x: number; y: number }

/** Keeps one world unit equal to one CSS pixel at z = 0, so an object can sit exactly on a DOM box. */
function Rig({ pulse, lean, onSlow }: { pulse: RefObject<Pulse>; lean: RefObject<Pointer>; onSlow: () => void }) {
  const invalidate = useThree((state) => state.invalidate)
  const gl = useThree((state) => state.gl)
  const light = useRef<DirectionalLight>(null)
  const timer = useRef<number | undefined>(undefined)
  const slow = useRef(0)
  const last = useRef(0)
  const pins = useMemo(
    () => ({
      hero: createAnchor('hero-track'),
      deck: createAnchor('space-story'),
      inbox: createAnchor('inbox-track'),
    }),
    [],
  )

  useLayoutEffect(() => {
    const draw = () => {
      if (document.hidden) return
      invalidate()
      // The Inbox panel takes its new height a frame after the scroll, and moves what is below it.
      requestAnimationFrame(() => requestAnimationFrame(() => invalidate()))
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
    // The browser scrolls the page before this frame is drawn. A canvas that scrolls with the page keeps its objects
    // on their content in the meantime. While a scene is pinned its content stands still, so the canvas does too.
    const holds = (read: ReturnType<typeof createAnchor>, top: number) => {
      const box = read(size.width, size.height)
      return !!box && box.top <= top && box.top + box.height >= size.height
    }
    const pinned =
      (roomy.matches && (holds(pins.hero, 0) || holds(pins.inbox, 0))) || (wide.matches && holds(pins.deck, 76))
    const layer = gl.domElement.closest<HTMLElement>('.spatial-stage')
    const main = layer?.parentElement
    if (layer && main) {
      layer.style.position = pinned ? 'fixed' : 'absolute'
      layer.style.transform = pinned ? '' : `translateY(${-main.getBoundingClientRect().top}px)`
    }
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
      shadow-radius={12}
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
  const geometry = useMemo(() => createGeometry(small), [small])
  const { brush, texture: trail } = useMemo(() => createBrush(small), [small])
  const materials = useMemo(() => createMaterials(dark, trail), [dark, trail])
  const screen = useMemo(() => createGlyph(...SCREEN_GRID, drawScreen), [])
  const picture = useMemo(() => createPicture(dark ? 'dark' : 'light', invalidate), [dark, invalidate])
  const pointer = useRef<Pointer>({ x: 0, y: 0 })
  const started = useRef(0)

  useEffect(() => {
    const studio = createStudio(gl, dark)
    scene.environment = studio
    scene.environmentIntensity = dark ? 0.85 : 1
    invalidate()
    return () => studio.dispose()
  }, [gl, scene, dark, invalidate])

  // Canvas text drawn before the font arrives would use the fallback face.
  useEffect(() => {
    let current = true
    void document.fonts.ready.then(() => {
      if (!current) return
      screen.paint()
      materials.etchedPale.print.paint()
      materials.etchedGraphite.print.paint()
      invalidate()
    })
    return () => {
      current = false
    }
  }, [screen, materials, invalidate])

  useEffect(
    () => () => {
      Object.values(geometry).forEach((item) => item.dispose())
    },
    [geometry],
  )
  useEffect(() => () => picture.dispose(), [picture])
  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const at = { x: event.clientX / window.innerWidth, y: event.clientY / window.innerHeight }
      brush.paint(at)
      pointer.current = { x: at.x * 2 - 1, y: at.y * 2 - 1 }
      invalidate()
    }
    const leave = () => {
      brush.lift()
      pointer.current = { x: 0, y: 0 }
      invalidate()
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [brush, invalidate])

  const read = useMemo(
    () => ({
      track: createAnchor('hero-track'),
      rest: createAnchor('hero-rest'),
      stage: createAnchor('hero-stage'),
      closing: createAnchor('closing'),
      field: createAnchor('closing-field'),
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
    // The scale lives in x, so the shader needs one uniform for both height and density.
    materials.reveal.trailFrame.value.set(0, 0, size.width, size.height)
    materials.reveal.screenSize.value.set(viewport.dpr, size.height * viewport.dpr)
  }, -1.5)

  const hero = (width: number, height: number): PagerPose | undefined => {
    const track = read.track(width, height)
    const rest = read.rest(width, height)
    const stage = read.stage(width, height)
    pulse.current.shade = 1
    if (!track || !rest || !stage) return
    const pinned = roomy.matches
    // The lifted cover is still passing for most of a window after the hero itself has left.
    if (!track.onScreen && (!pinned || track.top > 0 || track.top + track.height < -height)) return
    const progress = pinned ? trackProgress(track.top, track.height, height) : phase(-track.top / height, 0, 1.4) * 0.3
    if (!pinned && !rest.onScreen) return
    const pose = heroPose(progress, rest, stage)
    if (!pose.live) pulse.current.ambient = true
    const free = 1 - pose.settle
    // The pores close before the device grows, while they are still small.
    materials.reveal.reach.value = 1 - phase(progress, 0.3, 0.44)
    const power = phase(performance.now() - started.current, 500, 1500)
    // Past the hero the cover comes off, and the reader is inside.
    const past = pinned ? (height - track.top - track.height) / height : 0
    const lift = phase(past, 0, 0.42)
    // The page is far behind the device here, and a shadow that far off would land well away from it. The device keeps
    // only the soft one it carries, and the shadows on the page return once the cover has left.
    if (pinned) pulse.current.shade = phase(past, 1.7, 2)
    // Nearer the reader the cover also climbs faster than the recording. Once the foot of the recording is above the
    // middle of the window that would pull the opening off it, so the cover is lowered by the difference.
    const near = lift * (height * 0.95 + 4 * pose.scale)
    const foot = stage.y + stage.height / 2
    const above = (Math.hypot(foot, 60) - foot) / 2
    const drop = (above * near * 2 * Math.tan((FOV * Math.PI) / 360)) / height
    return {
      lift: (lift * height * 0.95) / pose.scale,
      drop: drop / pose.scale,
      ...pose,
      screen: pinned ? pose.screen : 0,
      yaw: pose.yaw + lean.current.x * 9 * free,
      pitch: pose.pitch + lean.current.y * 6 * free,
      power,
    }
  }

  const closing = (width: number, height: number) => {
    const box = read.closing(width, height)
    if (!box?.onScreen) return
    pulse.current.ambient = true
    // The page is far behind the device here, and a shadow that far off would fall across the footer. The device keeps
    // only the soft one it carries.
    const field = read.field(width, height)
    if (field) pulse.current.shade *= 1 - phase((height - field.top) / height, 0, 0.3)
    const travel = phase((height - box.top) / height, 0.1, 0.9)
    const scale = box.width / 112
    const open = (1 - travel) * 0.8
    // The message lands: the display wakes when the signal reaches the end of its line.
    const power = clamp(
      (pulse.current.signal.y - pulse.current.signal.scroll - box.top - box.height * 0.1) / (box.height * 0.3),
    )
    return { x: box.x - 14 * scale, y: box.y - 5 * scale, scale, pitch: 16, yaw: -26, roll: 5, open, power }
  }

  /** The page is far behind a whole pager, and right behind the page once the reader is inside it. */
  const depth = (height: number) => {
    const track = read.track(1, height)
    const end = read.field(1, height)
    if (!track || !end || !roomy.matches) return WALL + (end && roomy.matches ? 0 : 60)
    const inside = phase(trackProgress(track.top, track.height, height), 0.44, 0.8)
    const outside = phase((height - end.top) / height, 0.05, 0.75)
    return mix(mix(height * 0.8, WALL, inside), height * 0.5, outside)
  }

  const device = { geometry, materials, glyph: screen.texture }
  const parts = { geometry, materials, pulse }
  return (
    <>
      <Board geometry={geometry} materials={materials} pulse={pulse} depth={depth} />
      <Pager {...device} finish={dark ? 'graphite' : 'pale'} reveal picture={picture.read} pose={hero} />
      <Pager {...device} finish={dark ? 'graphite' : 'pale'} phaseOffset={1} pose={closing} />
      <PrivateLink geometry={geometry} materials={materials} pulse={pulse} />
      <SignalPanel geometry={geometry} materials={materials} pulse={pulse} />
      <Cable geometry={geometry} materials={materials} pulse={pulse} />
      <Vault geometry={geometry} materials={materials} pulse={pulse} />
      {/* The portraits Mali and Krit have in the recordings. */}
      <Portrait {...parts} name="private-one" letter="M" color="#c2410c" side={1} />
      <Portrait {...parts} name="private-two" letter="K" color="#1d4ed8" side={-1} />
      <Keys {...parts} />
      <Display {...parts} small={small} name="space-display" />
      <Display {...parts} small={small} name="private-display" />
      <Display {...parts} small={small} name="inbox-panel" />
      <Display {...parts} small={small} name="channel-display" />
      <Display {...parts} small={small} name="cross-display" />
      <Display {...parts} small={small} name="theme-display" />
      <Display {...parts} small={small} name="apps-display" />
    </>
  )
}

export default function Stage() {
  const theme = useTheme()
  const [retired, setRetired] = useState(false)
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null)
  const [small] = useState(() => !wide.matches)
  const pulse = useRef<Pulse>({
    ambient: false,
    shade: 1,
    signal: { reach: 0, y: 0, scroll: 0 },
  })
  const lean = useRef<Pointer>({ x: 0, y: 0 })

  // `has-scene` swaps the CSS stand-ins for the rendered objects, and back again if the context is lost.
  useEffect(() => {
    const main = canvas?.closest('main')
    if (!canvas || !main) return
    const swap = (scene: boolean) => {
      main.classList.toggle('has-scene', scene)
      main.classList.toggle('no-scene', !scene)
    }
    const show = () => swap(true)
    const fallback = () => swap(false)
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
      resize={{ scroll: false }}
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
