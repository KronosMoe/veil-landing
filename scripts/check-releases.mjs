import { readdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const dir = 'src/content/releases/'
const files = readdirSync(dir).filter((name) => name.endsWith('.md'))
for (const name of files) {
  assert.match(name, /^\d+\.\d+\.\d+\.(en|th)\.md$/)
  for (const lang of ['en', 'th'])
    assert(files.includes(name.replace(/(en|th)\.md$/, lang + '.md')), 'Missing translation for ' + name)
  const text = readFileSync(dir + name, 'utf8')
  assert.match(text, /^# [^\n]+\n+\S/)
  assert.doesNotMatch(text, /\[DRAFT\]/)
  if (name.endsWith('.th.md')) assert.match(text, /[ก-๙]/)
}
