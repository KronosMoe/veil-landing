/** The one line that runs down the page. Pure page-pixel geometry, y pointing down. */
export type Point = { x: number; y: number }
export type Route = { points: Point[]; /** Distance from the start to each point. */ along: number[]; length: number }

const gap = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y)

/** Rounds every corner of a path the way the app rounds its canvas. */
export function layRoute(corners: Point[], radius: number): Route {
  const points: Point[] = []
  corners.forEach((at, i) => {
    const before = corners[i - 1]
    const after = corners[i + 1]
    if (!before || !after) return points.push(at)
    const cut = Math.min(radius, gap(before, at) / 2, gap(at, after) / 2)
    if (cut < 1) return points.push(at)
    const on = (to: Point) => {
      const t = cut / gap(at, to)
      return { x: at.x + (to.x - at.x) * t, y: at.y + (to.y - at.y) * t }
    }
    const [from, to] = [on(before), on(after)]
    for (let step = 0; step <= 6; step++) {
      const t = step / 6
      const curve = (a: number, b: number, c: number) => a * (1 - t) ** 2 + 2 * b * t * (1 - t) + c * t ** 2
      points.push({ x: curve(from.x, at.x, to.x), y: curve(from.y, at.y, to.y) })
    }
  })
  const along = [0]
  for (let i = 1; i < points.length; i++) along.push(along[i - 1] + gap(points[i - 1], points[i]))
  return { points, along, length: along[along.length - 1] }
}

/** How far a signal has travelled once it may go no lower than `y`. Level runs are crossed at once. */
export function reachAt({ points, along }: Route, y: number) {
  if (y <= points[0].y) return 0
  for (let i = 1; i < points.length; i++) {
    if (points[i].y <= y) continue
    const t = (y - points[i - 1].y) / (points[i].y - points[i - 1].y)
    return along[i - 1] + (along[i] - along[i - 1]) * t
  }
  return along[along.length - 1]
}

export function pointAt({ points, along }: Route, distance: number): Point {
  let i = 1
  while (i < points.length - 1 && along[i] < distance) i++
  const t = Math.max(0, Math.min(1, (distance - along[i - 1]) / (along[i] - along[i - 1] || 1)))
  return {
    x: points[i - 1].x + (points[i].x - points[i - 1].x) * t,
    y: points[i - 1].y + (points[i].y - points[i - 1].y) * t,
  }
}

/** Distance to where a level run at height `y` passes `x`. */
export function levelAt({ points, along }: Route, x: number, y: number) {
  const i = points.findIndex((at, k) => k > 0 && at.y === y && points[k - 1].y === y)
  return i < 0 ? 0 : along[i - 1] + Math.abs(x - points[i - 1].x)
}

/** The same path at a constant distance, mitred at every point. */
function offsetRoute({ points }: Route, by: number): Route {
  const normal = (a: Point, b: Point) => {
    const d = gap(a, b) || 1
    return { x: -(b.y - a.y) / d, y: (b.x - a.x) / d }
  }
  const moved = points.map((at, i) => {
    const one = normal(points[Math.max(0, i - 1)], points[Math.max(1, i)])
    const two = normal(points[Math.min(points.length - 2, i)], points[Math.min(points.length - 1, i + 1)])
    const scale = by / (1 + one.x * two.x + one.y * two.y || 1)
    return { x: at.x + (one.x + two.x) * scale, y: at.y + (one.y + two.y) * scale }
  })
  return layRoute(moved, 0)
}

/** Flat ribbon vertices for part of a route: x, y, distance along it, and which edge the vertex is on. */
export function ribbon(route: Route, width: number, from = 0, to = route.length) {
  const inner = route.points.filter((_, i) => route.along[i] > from && route.along[i] < to)
  const line = layRoute([pointAt(route, from), ...inner, pointAt(route, to)], 0)
  const [left, right] = [offsetRoute(line, -width / 2), offsetRoute(line, width / 2)]
  const vertices: number[] = []
  const edges: number[] = []
  const index: number[] = []
  line.points.forEach((_, i) => {
    vertices.push(left.points[i].x, left.points[i].y, right.points[i].x, right.points[i].y)
    edges.push(from + line.along[i], -1, from + line.along[i], 1)
    if (i) index.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1)
  })
  return { vertices, edges, index }
}

/** Section edges and gutters, in pixels from the top left of <main>. */
export type Layout = {
  start: Point
  gutter: number
  width: number
  space: number
  link: number
  bridge: number
  apps: number
  privacy: number
  /** Where the line leaves the gutter for the last device. */
  turn: number
  end: Point
}

/** Down one gutter, across between sections, and through the parts that carry the signal themselves. */
export function corners({ start, gutter, width, space, link, bridge, apps, privacy, turn, end }: Layout): Point[] {
  const [left, right] = [gutter / 2, width - gutter / 2]
  return [
    start,
    { x: start.x, y: space },
    { x: left, y: space },
    { x: left, y: link },
    { x: right, y: link },
    { x: right, y: bridge },
    { x: left, y: bridge },
    { x: left, y: apps },
    { x: right, y: apps },
    { x: right, y: privacy },
    { x: left, y: privacy },
    { x: left, y: turn },
    { x: end.x, y: turn },
    end,
  ]
}
