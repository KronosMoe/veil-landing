import assert from 'node:assert/strict'
import test from 'node:test'
import { createTrail } from './trail.ts'

test('a fast diagonal stroke has no holes and lifting starts a separate stroke', () => {
  const brush = createTrail(100, 100)
  brush.paint({ x: 0, y: 0 })
  brush.paint({ x: 0.9, y: 0.9 })
  brush.lift()
  brush.paint({ x: 0, y: 0.9 })
  assert.equal(brush.advance(0), true)
  for (let i = 0; i <= 90; i++) assert.ok(brush.pixels[i * 101] > 230)
  assert.equal(brush.pixels[9045], 0)
  assert.ok(brush.pixels[9000] > brush.pixels[9006])
})

test('decay is independent of frame rate and the texture goes idle after the reveal', () => {
  for (const hz of [24, 60, 144]) {
    const brush = createTrail(48, 32)
    brush.paint({ x: 0.5, y: 0.5 })
    for (let frame = 0; frame < hz; frame++) brush.advance(1 / hz)
    assert.equal(brush.pixels[16 * 48 + 24], 9)
    brush.advance(0.21)
    assert.ok(brush.pixels.every((pixel) => pixel === 0))
    assert.equal(brush.advance(1 / hz), false)
  }
})
