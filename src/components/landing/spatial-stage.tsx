import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'

const Stage = lazy(() => import('./scene/stage'))

/** Tells the page that no scene is coming, so it does not keep room for one. */
const standIn = (on: boolean) => document.querySelector('.home')?.classList.toggle('no-scene', on)

// Loading a decorative scene must never take the product tour down with it.
class SceneBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    standIn(true)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function SpatialStage() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const forced = window.matchMedia('(forced-colors: active)')
    const update = () => {
      if (document.hidden) return
      const decide = (scene: boolean) => {
        standIn(!scene)
        setEnabled(scene)
      }
      const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
      if (
        forced.matches ||
        !window.WebGL2RenderingContext ||
        device.connection?.saveData ||
        (device.deviceMemory ?? 8) <= 2
      )
        return decide(false)
      // WebGL2RenderingContext can exist even when GPU access is disabled.
      const probe = document.createElement('canvas').getContext('webgl2')
      probe?.getExtension('WEBGL_lose_context')?.loseContext()
      decide(!!probe)
    }
    // Let the poster, fonts and controls paint before booting the renderer.
    let idle: number | undefined
    const frame = requestAnimationFrame(() => {
      if ('requestIdleCallback' in window) idle = requestIdleCallback(update, { timeout: 1000 })
      else update()
    })
    const resume = () => {
      if (!document.hidden) {
        document.removeEventListener('visibilitychange', resume)
        update()
      }
    }
    if (document.hidden) document.addEventListener('visibilitychange', resume)
    forced.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      if (idle !== undefined) cancelIdleCallback(idle)
      document.removeEventListener('visibilitychange', resume)
      forced.removeEventListener('change', update)
    }
  }, [])

  if (!enabled) return null
  return (
    <SceneBoundary>
      <Suspense fallback={null}>
        <div className="spatial-stage" aria-hidden="true">
          <Stage />
        </div>
      </Suspense>
    </SceneBoundary>
  )
}
