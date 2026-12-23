#!/usr/bin/env node
/**
 * Checks Thai copy against docs/th-TH.glossary.json. Fails on what is wrong by rule (keys, variables, malformed
 * Thai, terms the glossary forbids); only warns about what needs a reader's judgement. Offline, no services.
 *
 *   node scripts/check-thai.mjs [--all] <file or folder>...
 *
 * The original lives in the `veil` repository; veil-microservice and veil-landing carry a copy of this file and of
 * the glossary. docs/LOCALIZATION.md in `veil` explains both.
 */
/* eslint-disable no-console */
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { basename, dirname, join, relative, resolve } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

// TypeScript comes from whichever package runs the check.
const ts = createRequire(join(process.cwd(), 'package.json'))('typescript')

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const GLOSSARY = 'docs/th-TH.glossary.json'
const THAI = /[\u0e00-\u0e7f]/

/* ---------------------------------------------------------------- rules -- */

// Marks that sit above or below a letter: there must be one to sit on.
const MARK = '\u0e31\u0e34-\u0e3a\u0e47-\u0e4e'
const MALFORMED = [
  [/\ufffd/, 'broken character (U+FFFD)'],
  [/[\u200b\ufeff]/, 'invisible character (zero-width space or BOM)'],
  [/\u0e40\u0e40/, 'เ typed twice instead of แ'],
  [/\u0e4d[\u0e48-\u0e4b]?\u0e32/, 'ำ typed as two characters'],
  // eslint-disable-next-line no-misleading-character-class -- lone marks are what it looks for
  [new RegExp(`(?:^|[^\\u0e01-\\u0e2e${MARK}])[${MARK}]`), 'vowel or tone mark with no letter under it'],
  [new RegExp(`([${MARK}])\\1`), 'the same mark typed twice'],
  [/[\u0e48-\u0e4b]{2}/, 'two tone marks on one letter'],
  [/[\u0e40-\u0e44](?![\u0e01-\u0e2e])/, 'leading vowel with no letter after it'],
]

const STIFF = [
  [/ทำการ(?!์)/, 'ทำการ: use the verb alone'],
  [/ดำเนินการ/, 'ดำเนินการ: name the action'],
  [/ดังกล่าว/, 'ดังกล่าว: use นี้, นั้น, or the noun'],
  [/ในการที่จะ/, 'ในการที่จะ: use เพื่อ'],
  [/เรียบร้อยแล้ว/, 'เรียบร้อยแล้ว: แล้ว is usually enough'],
  [/ของคุณ.*ของคุณ/s, 'ของคุณ more than once'],
  [/(?:ครับ|ค่ะ|นะ)(?=[\s.!]|$)(?<!(?:ถา|ฐา|ข|ช|แ|ค|ลักษ)นะ)/, 'sentence particle (ครับ, ค่ะ, นะ)'],
  [/[A-Za-z][\u0e01-\u0e2e\u0e40-\u0e44]|[\u0e00-\u0e7f][A-Za-z]/, 'no space between Thai and Latin text'],
]

/** What is wrong with one piece of Thai: `[message, isError]` pairs. */
function reviewText(text, glossary, file = '') {
  const found = []
  for (const [pattern, message] of MALFORMED) if (pattern.test(text)) found.push([message, true])
  for (const term of glossary.terms) {
    if (term.allowFiles?.some((name) => file.endsWith(name))) continue
    const rest = (term.exceptions ?? []).reduce((left, allowed) => left.replaceAll(allowed, ' '), text)
    const say = (word) => `“${word}” for ${term.en}: use ${term.th}`
    for (const word of term.disallowed ?? []) if (rest.includes(word)) found.push([say(word), true])
    for (const word of term.review ?? [])
      if (rest.includes(word)) found.push([`${say(word)}, unless meant plainly`, false])
  }
  for (const [pattern, message] of STIFF) if (pattern.test(text)) found.push([message, false])
  return found
}

/* --------------------------------------------------------------- source -- */

const parse = (file, source) => ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)

const walk = (node, visit) => {
  visit(node)
  ts.forEachChild(node, (child) => walk(child, visit))
}

const isText = (node) => ts.isStringLiteralLike(node) || ts.isTemplateExpression(node)

/** A literal's words, with a control character standing for each `${}`. */
const words = (node) =>
  ts.isTemplateExpression(node)
    ? node.head.text + node.templateSpans.map((span) => `\u0001${span.literal.text}`).join('')
    : node.text

const variables = (node) =>
  ts.isTemplateExpression(node) ? [...new Set(node.templateSpans.map((span) => span.expression.getText()))].sort() : []

const lineOf = (node) => node.getSourceFile().getLineAndCharacterOfPosition(node.getStart()).line + 1

/** Thai literals, and `t('one language', 'the other')` calls whose two texts use different variables. */
function reviewSource(file, source, glossary) {
  const found = []
  if (!/\.tsx?$/.test(file)) {
    source.split('\n').forEach((line, index) => {
      if (THAI.test(line)) for (const hit of reviewText(line.trim(), glossary, file)) found.push([index + 1, ...hit])
    })
    // Markup puts Latin next to Thai all the time.
    return found.filter(([, message]) => !message.startsWith('no space'))
  }
  walk(parse(file, source), (node) => {
    if ((isText(node) || ts.isJsxText(node)) && THAI.test(node.getText())) {
      for (const hit of reviewText(words(node).trim(), glossary, file)) found.push([lineOf(node), ...hit])
    }
    if (ts.isCallExpression(node) && node.expression.getText() === 't' && node.arguments.length === 2) {
      const [a, b] = node.arguments
      if (isText(a) && isText(b) && String(variables(a)) !== String(variables(b))) {
        found.push([lineOf(node), `the two languages use different variables: ${variables(a)} / ${variables(b)}`, true])
      }
    }
  })
  return found
}

/* --------------------------------------------- en/ and th/ dictionaries -- */

/** Key path -> the node holding its text, for every leaf of a dictionary file. */
function leaves(sourceFile) {
  const found = new Map()
  const visit = (object, path) => {
    for (const property of object.properties) {
      if (!property.name) continue
      const key = [...path, property.name.text ?? property.name.getText()]
      let value = property.initializer ?? property
      while (ts.isAsExpression(value) || ts.isSatisfiesExpression(value)) value = value.expression
      if (ts.isObjectLiteralExpression(value)) visit(value, key)
      else found.set(key.join('.'), value)
    }
  }
  walk(sourceFile, (node) => {
    if (ts.isVariableDeclaration(node) && node.parent.parent.parent === sourceFile && node.initializer) {
      if (ts.isObjectLiteralExpression(node.initializer)) visit(node.initializer, [])
    }
  })
  return found
}

/** Positions of the parameters a copy function uses, or null when the value is not a function. */
function usedParameters(node) {
  if (!ts.isArrowFunction(node)) return null
  const used = new Set()
  node.parameters.forEach((parameter, index) => {
    const names = new Set()
    walk(parameter.name, (child) => ts.isIdentifier(child) && names.add(child.text))
    walk(node.body, (child) => ts.isIdentifier(child) && names.has(child.text) && used.add(index))
  })
  return used
}

function reviewDictionary(enFile, thFile) {
  const [en, th] = [leaves(enFile), leaves(thFile)]
  const found = []
  for (const [key, node] of en) {
    const other = th.get(key)
    if (!other) {
      found.push([1, `missing key ${key}`, true])
      continue
    }
    const [wanted, used] = [usedParameters(node), usedParameters(other)]
    const lost = [...(wanted ?? [])].filter((index) => !used?.has(index))
    if (lost.length) {
      const names = lost.map((index) => node.parameters[index].name.getText()).join(', ')
      found.push([lineOf(other), `${key} loses the variable ${names}`, true])
    }
  }
  for (const [key, node] of th) if (!en.has(key)) found.push([lineOf(node), `unknown key ${key}`, true])
  return found
}

/** Leaf names that appear nowhere outside the dictionaries, and text written straight into JSX. */
function reviewUse(dictionaries, sources) {
  const found = []
  const seen = new Set(sources.flatMap(([, source]) => source.match(/[A-Za-z_$][\w$]*/g) ?? []))
  for (const [file, dictionary] of dictionaries) {
    for (const [path, node] of leaves(dictionary)) {
      const key = path.split('.').at(-1)
      if (/^[A-Za-z_$][\w$]*$/.test(key) && !seen.has(key))
        found.push([file, lineOf(node), `unused key ${path}`, false])
    }
  }
  const spoken = new Set(['aria-label', 'title', 'placeholder', 'alt'])
  for (const [file, source] of sources) {
    if (!file.endsWith('.tsx')) continue
    walk(parse(file, source), (node) => {
      const text = ts.isJsxText(node)
        ? node.text
        : ts.isJsxAttribute(node) && spoken.has(node.name.getText()) && node.initializer?.text
      if (text && /[A-Za-z]{2,} [A-Za-z]{2,}/.test(text)) {
        found.push([file, lineOf(node), `text outside the dictionaries: “${text.trim().slice(0, 60)}”`, false])
      }
    })
  }
  return found
}

/* ------------------------------------------------------------------ run -- */

const files = (path) =>
  statSync(path).isDirectory()
    ? readdirSync(path)
        .filter((name) => !['node_modules', 'dist', 'coverage'].includes(name))
        .flatMap((name) => files(join(path, name)))
    : [path]

function selfTest() {
  const glossary = {
    terms: [
      { en: 'Inbox', th: 'Inbox', disallowed: ['อินบ็อกซ์'] },
      { en: 'Key', th: 'คีย์', disallowed: ['กุญแจ'], exceptions: ['พวงกุญแจ'] },
      { en: 'Task board', th: 'บอร์ดงาน', disallowed: ['กระดานงาน'], allowFiles: ['legal-th.ts'] },
    ],
  }
  const errors = (text, file) => reviewText(text, glossary, file).filter(([, isError]) => isError).length
  const clean = [
    'เปิด Inbox',
    'เก็บไว้ในพวงกุญแจของระบบ',
    'น้ำใจผู้ใช้ที่นี่',
    'เพิ่มสถานะแล้ว',
    'ก็ได้',
    '\u0001 คนกำลังพิมพ์…',
  ]
  for (const text of clean) assert.deepEqual(reviewText(text, glossary), [], text)
  for (const text of ['เปิดอินบ็อกซ์', 'กุญแจเข้ารหัส', 'เเชท', 'ทํา', '่ที่', 'ที่่', 'แชท\ufffd', 'ส่งข้อเสนอแ']) {
    assert.ok(errors(text) > 0, text)
  }
  assert.equal(errors('กระดานงาน', 'src/legal-th.ts'), 0)
  assert.equal(errors('กระดานงาน', 'src/faq-th.ts'), 1)
  assert.deepEqual(
    ['ทำการบันทึก', 'ลองอีกครั้งนะ', 'แพ็กเกจ Freeและ'].map((text) => reviewText(text, glossary).map(([, bad]) => bad)),
    [[false], [false], [false]],
  )
  const dictionary = (body) => parse('x.ts', `export const x = {${body}}`)
  const compare = (en, th) => reviewDictionary(dictionary(en), dictionary(th)).map(([, message]) => message)
  assert.deepEqual(compare("a: 'A', b: { c: (n: number) => `${n}` }", "a: 'ก', b: { c: (x: number) => `${x} คน` }"), [])
  assert.deepEqual(compare("a: 'A', b: (n: string) => `${n}`", "b: () => 'คน', z: 'ฮ'"), [
    'missing key a',
    'b loses the variable n',
    'unknown key z',
  ])
  assert.equal(reviewSource('x.tsx', 't(`Hi ${name}`, `สวัสดี`)', glossary).length, 1)
  assert.equal(reviewSource('x.tsx', 't(`Hi ${name}`, `สวัสดี ${name}`)', glossary).length, 0)
}

const options = process.argv.slice(2)
const paths = options.filter((option) => !option.startsWith('--'))
selfTest()

const glossary = JSON.parse(readFileSync(join(ROOT, GLOSSARY), 'utf8'))
const all = paths.flatMap(files).filter((file) => /\.(tsx?|html)$/.test(file) && !/\.(test|spec|d)\.tsx?$/.test(file))
const found = []

// A copy that has drifted from the original, when both are checked out side by side.
for (const name of [GLOSSARY, 'scripts/check-thai.mjs']) {
  const original = join(ROOT, '..', 'veil', name)
  if (existsSync(original) && readFileSync(original, 'utf8') !== readFileSync(join(ROOT, name), 'utf8')) {
    found.push([name, 1, 'differs from the original in ../veil: copy it here', false])
  }
}

const isDictionary = (file) => /[\\/]i18n[\\/](en|th)[\\/]/.test(file)
const sources = all.map((file) => [file, readFileSync(file, 'utf8')])
for (const [file, source] of sources) {
  if (THAI.test(source)) for (const hit of reviewSource(file, source, glossary)) found.push([file, ...hit])
}
const english = sources.filter(([file]) => /[\\/]i18n[\\/]en[\\/]/.test(file))
for (const [file, source] of english) {
  if (basename(file) === 'index.ts') continue
  const thai = file.replace(/([\\/])en([\\/][^\\/]+)$/, '$1th$2')
  if (existsSync(thai)) {
    for (const hit of reviewDictionary(parse(file, source), parse(thai, readFileSync(thai, 'utf8'))))
      found.push([thai, ...hit])
  } else found.push([file, 1, 'has no Thai file', true])
}
if (english.length) {
  const dictionaries = english.map(([file, source]) => [file, parse(file, source)])
  found.push(
    ...reviewUse(
      dictionaries,
      sources.filter(([file]) => !isDictionary(file)),
    ),
  )
}

const show = ([file, line, message]) => `  ${relative(process.cwd(), resolve(file))}:${line}  ${message}`
const errors = found.filter(([, , , isError]) => isError)
const warnings = found.filter(([, , , isError]) => !isError)
if (warnings.length) {
  const shown = options.includes('--all') ? warnings : warnings.slice(0, 5)
  console.log(`Thai copy: ${warnings.length} to look at (not failures)`)
  console.log(shown.map(show).join('\n'))
  if (shown.length < warnings.length) console.log('  … run with --all for the rest')
}
if (errors.length) {
  console.error(`Thai copy: ${errors.length} to fix`)
  console.error(errors.map(show).join('\n'))
  process.exitCode = 1
} else {
  console.log(`Thai copy: ${all.length} files checked, nothing to fix`)
}
