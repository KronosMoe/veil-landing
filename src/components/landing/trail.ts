export type Point = { x: number; y: number }

// One channel, screen-aligned with the membrane. Keep the decay accumulator
// separate from the upload bytes so tiny frame deltas never round to zero.
export function createTrail(width: number, height: number) {
  const strength = new Float32Array(width * height)
  const pixels = new Uint8Array(strength.length)
  const radius = Math.min(width, height) * 0.155
  let last: Point | undefined
  let remaining = 0

  function stamp(cx: number, cy: number) {
    const right = Math.min(width - 1, cx + radius)
    const bottom = Math.min(height - 1, cy + radius)
    for (let y = Math.max(0, Math.ceil(cy - radius)); y <= bottom; y++) {
      for (let x = Math.max(0, Math.ceil(cx - radius)); x <= right; x++) {
        const d = ((x - cx) ** 2 + (y - cy) ** 2) / (radius * radius)
        if (d >= 1) continue
        const i = y * width + x
        strength[i] = Math.max(strength[i], (1 - d) ** 2)
      }
    }
  }

  return {
    pixels,
    lift() {
      last = undefined
    },
    paint(uv: Point) {
      const x = uv.x * width
      const y = uv.y * height
      const from = last ?? { x, y }
      const dx = x - from.x
      const dy = y - from.y
      const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / (radius * 0.25)))
      for (let k = 1; k <= steps; k++) stamp(from.x + (dx * k) / steps, from.y + (dy * k) / steps)
      last = { x, y }
      remaining = 1.2
    },
    advance(seconds: number) {
      if (remaining <= 0) return false
      remaining -= seconds
      const retention = remaining > 0 ? Math.exp(-3.4 * seconds) : 0
      for (let i = 0; i < strength.length; i++) {
        strength[i] *= retention
        pixels[i] = Math.round(255 * strength[i])
      }
      return true
    },
  }
}
