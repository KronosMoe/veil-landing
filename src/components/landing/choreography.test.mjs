import assert from 'node:assert/strict'
import test from 'node:test'
import { connection, deckDepth, DEVICE, heroPose, inboxPose, trackProgress } from './choreography.ts'

const rest = { x: -60, y: 40, width: 640 }
const stage = { x: -200, y: 30, width: 896 }

test('the hero display lands exactly on the DOM stage before the recording takes over', () => {
  for (const progress of [0.8, 0.9, 1]) {
    const pose = heroPose(progress, rest, stage)
    assert.equal(pose.live, true)
    assert.deepEqual([pose.pitch, pose.yaw, pose.roll, pose.open], [0, 0, 0, 0])
    assert.deepEqual([pose.x, pose.y], [stage.x, stage.y])
    assert.equal(pose.scale * DEVICE.screenWidth, stage.width)
    assert.equal(pose.screen, 1)
  }
  assert.equal(heroPose(0.79, rest, stage).live, false)
})

test('the hero starts closed at its layout size and clears the headline before it grows', () => {
  const start = heroPose(0, rest, stage)
  assert.equal(start.open, 0)
  assert.equal(start.copy, 1)
  assert.equal(start.scale * DEVICE.width, rest.width)
  const separated = heroPose(0.43, rest, stage)
  assert.equal(separated.open, 1)
  assert.equal(separated.copy, 0)
  assert.equal(separated.settle, 0)
})

test('the Inbox quiets every signal before it names one or opens', () => {
  for (let i = 0; i <= 100; i++) {
    const pose = inboxPose(i / 100)
    if (pose.label > 0.05 || pose.open > 0) assert.ok(pose.quiet > 0.98, String(i))
  }
  assert.deepEqual(inboxPose(1), { quiet: 1, label: 1, open: 1 })
})

test('the Cross-Space path only moves forward and finishes', () => {
  let last = connection(0)
  assert.deepEqual(last, { draw: 0, settle: 0 })
  for (let i = 1; i <= 100; i++) {
    const next = connection(i / 100)
    assert.ok(next.draw >= last.draw && next.settle >= last.settle)
    last = next
  }
  assert.deepEqual(last, { draw: 1, settle: 1 })
})

test('one plate is in front and the deck keeps the others in order', () => {
  for (let active = 0; active < 3; active++) {
    assert.deepEqual([0, 1, 2].map((i) => deckDepth(i, active, 3)).sort(), [0, 1, 2])
    assert.equal(deckDepth(active, active, 3), 0)
  }
})

test('track progress is clamped and safe when nothing is pinned', () => {
  assert.equal(trackProgress(200, 2000, 900), 0)
  assert.equal(trackProgress(-550, 2000, 900), 0.5)
  assert.equal(trackProgress(-4000, 2000, 900), 1)
  assert.equal(trackProgress(-100, 600, 900), 0)
})
