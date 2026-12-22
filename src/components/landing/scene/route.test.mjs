import assert from 'node:assert/strict'
import test from 'node:test'
import { layRoute, levelAt, pointAt, reachAt, ribbon } from './route.ts'

const corners = [
  { x: 500, y: 0 },
  { x: 500, y: 200 },
  { x: 40, y: 200 },
  { x: 40, y: 900 },
]
const route = layRoute(corners, 30)

test('corners are rounded and the ends stay put', () => {
  assert.deepEqual([route.points[0], route.points.at(-1)], [corners[0], corners.at(-1)])
  assert.deepEqual(route.points[1], { x: 500, y: 170 })
  assert.deepEqual(route.points[7], { x: 470, y: 200 })
  assert.ok(route.points[4].x < 500 && route.points[4].y < 200)
})

test('the signal only moves forward as the page scrolls, and covers the whole route', () => {
  let last = 0
  for (let y = -100; y <= 1000; y += 5) {
    const reach = reachAt(route, y)
    assert.ok(reach >= last, String(y))
    assert.ok(pointAt(route, reach).y <= Math.max(0, y) + 1e-6)
    last = reach
  }
  assert.equal(reachAt(route, -100), 0)
  assert.equal(last, route.length)
})

test('a ribbon has finite vertices and stays inside its own range', () => {
  const { vertices, edges, index } = ribbon(route, 6, 100, 400)
  assert.ok(vertices.every(Number.isFinite))
  assert.ok(Math.max(...index) < vertices.length / 2)
  const along = edges.filter((_, i) => i % 2 === 0)
  assert.equal(Math.min(...along), 100)
  assert.equal(Math.round(Math.max(...along)), 400)
})

test('a level run can be cut where it passes a part', () => {
  assert.deepEqual(pointAt(route, levelAt(route, 300, 200)), { x: 300, y: 200 })
  assert.equal(levelAt(route, 300, 555), 0)
})
