import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { argv } from 'node:process'

const files = [
  'components/ui/button.tsx',
  'components/ui/button-group.tsx',
  'components/ui/card.tsx',
  'components/ui/collapse.tsx',
  'components/ui/dropdown-menu.tsx',
  'components/ui/dropdown-select.tsx',
  'components/ui/input.tsx',
  'components/ui/textarea.tsx',
  'components/ui/typography.tsx',
  'components/ui/variants/button.variants.ts',
  'components/ui/variants/card.variants.ts',
  'components/ui/variants/dropdown.variants.ts',
  'components/ui/variants/input.variants.ts',
  'components/ui/variants/textarea.variants.ts',
  'components/ui/variants/toolbar.variants.ts',
  'components/ui/variants/typography.variants.ts',
  'lib/app/motion.ts',
  'themes/root.css',
]
const imports = {
  '@/lib/app/utils': '@/lib/utils',
  '@/components/loading/components/Spinner': '@/components/ui/veil-spinner',
  '@/components/loading/wisp/useReducedMotion': '@/lib/veil-ui-adapters',
  '@/hooks/app/useFullscreenPortalContainer': '@/lib/veil-ui-adapters',
  '@/i18n': '@/lib/veil-ui-adapters',
  '@radix-ui/react-dropdown-menu': '@/components/ui/motion-dropdown',
}

const check = argv.includes('--check')

const upstream = (file) => readFile(new URL(`../../veil/src/${file}`, import.meta.url), 'utf8')

async function sync(file, expected) {
  const output = new URL(`../src/${file}`, import.meta.url)
  if (check) {
    const current = await readFile(output, 'utf8').catch((error) => {
      if (error.code === 'ENOENT') return undefined
      throw error
    })
    if (current !== expected) throw new Error(`${file} differs from Veil. Run pnpm sync:veil-ui.`)
  } else {
    await mkdir(new URL('.', output), { recursive: true })
    await writeFile(output, expected)
  }
}

for (const file of files) {
  const source = await upstream(file)
  const adapted = source.replace(/from '([^']+)'/g, (statement, name) =>
    Object.hasOwn(imports, name) ? `from '${imports[name]}'` : statement,
  )
  await sync(file, `/* Synced from veil/src/${file} by scripts/sync-veil-ui.mjs. */\n${adapted}`)
}

const [global, flow] = await Promise.all([upstream('global.css'), upstream('themes/veil-flow.css')])
const tokenGroups =
  /--(?:color-(?:line|hover|press|selected|gray-|presence|status-|notification)|elevation-overlay|motion-|ease-)/
const extract = (source, pattern) => {
  const match = source.match(pattern)
  if (!match) throw new Error(`Missing Veil UI source block: ${pattern}`)
  return match[0]
}
const declarations = (source, pattern) =>
  extract(source, pattern)
    .split('\n')
    .filter((line) => tokenGroups.test(line))

const geometry = [
  'flow-control',
  'flow-nav-row',
  'flow-menu',
  'flow-detail-radius',
  'flow-control-radius',
  'flow-card-radius',
]
  .map((name) => extract(flow, new RegExp(`^@utility ${name} [{][\\s\\S]*?^[}]`, 'm')))
  .join('\n\n')
const shared = [
  `/* Synced from Veil's global.css and themes/veil-flow.css by scripts/sync-veil-ui.mjs. */`,
  extract(flow, /^:root \{[\s\S]*?^\}/m),
  extract(flow, /^:root\.dark \{[\s\S]*?^\}/m),
  `:root {\n${declarations(global, /^:root \{[\s\S]*?^\}/m).join('\n')}\n}`,
  `.dark {\n${declarations(global, /^\.dark \{[\s\S]*?^\}/m).join('\n')}\n}`,
  geometry,
  extract(global, /^@keyframes submit-check \{[\s\S]*?^\}/m),
]
await sync('themes/flow-foundation.css', shared.join('\n\n') + '\n')
