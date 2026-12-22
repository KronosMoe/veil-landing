import assert from 'node:assert/strict'
import test from 'node:test'
import { getTheme, subscribeToTheme } from './theme.ts'

test('OS appearance changes synchronize all subscribers after the view transition applies', async (t) => {
  const system = new EventTarget()
  const classes = new Set()
  const root = {
    style: {},
    dataset: {},
    classList: {
      contains: (name) => classes.has(name),
      toggle: (name, value) => (value ? classes.add(name) : classes.delete(name)),
    },
    removeAttribute() {},
  }
  let apply
  globalThis.window = {
    matchMedia: (query) => (query.includes('color-scheme') ? system : { matches: false }),
    scrollTo() {},
  }
  globalThis.document = {
    documentElement: root,
    startViewTransition(update) {
      const finished = new Promise((resolve) => {
        apply = () => {
          update()
          resolve()
        }
      })
      return { ready: finished, finished }
    },
  }
  t.after(() => {
    delete globalThis.window
    delete globalThis.document
  })
  const updates = []
  const a = subscribeToTheme(() => updates.push(['toggle', getTheme()]))
  const b = subscribeToTheme(() => updates.push(['clip', getTheme()]))
  system.matches = true
  system.dispatchEvent(new Event('change'))
  assert.deepEqual(updates, [])
  apply()
  await Promise.resolve()
  assert.deepEqual(updates, [
    ['toggle', 'dark'],
    ['clip', 'dark'],
  ])
  a()
  b()
  system.matches = false
  system.dispatchEvent(new Event('change'))
  assert.equal(getTheme(), 'dark')
})
