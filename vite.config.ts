import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import eslint from 'vite-plugin-eslint2'
import tsconfigPaths from 'vite-tsconfig-paths'
import path from 'path'
import type { PluginOption } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { ROUTE_META } from './src/content/route-meta'

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

// The app is client-rendered, so crawlers that skip JS (Facebook, LinkedIn, Slack) would see the homepage's
// tags on every URL. Write each route its own index.html with the right head; the app still boots over it.
// shortcut: head tags only, the body stays empty until JS runs; upgrade to full prerendering if non-Google bots matter.
function routeHeads(): PluginOption {
  let outDir = 'dist'
  return {
    name: 'route-heads',
    apply: 'build',
    configResolved: (config) => {
      outDir = config.build.outDir
    },
    closeBundle() {
      const base = readFileSync(`${outDir}/index.html`, 'utf8')
      const origin = 'https://veil.in.th'
      for (const [
        route,
        {
          th: { title, description },
        },
      ] of Object.entries(ROUTE_META)) {
        const url = origin + route
        const html = base
          .replace(/<title[^>]*>.*?<\/title>/, `<title data-route-head>${escape(title)}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*"/, `$1${escape(description)}"`)
          .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
          .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
          .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"/g, `$1${escape(title)}"`)
          .replace(
            /(<meta (?:property="og:description"|name="twitter:description") content=")[^"]*"/g,
            `$1${escape(description)}"`,
          )
        mkdirSync(`${outDir}${route}`, { recursive: true })
        writeFileSync(`${outDir}${route}/index.html`, html)
        if (route !== '/') writeFileSync(`${outDir}${route}.html`, html)
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  process.env = { ...process.env, ...env }

  return {
    optimizeDeps: {},
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            'dropdown-menu': ['@radix-ui/react-dropdown-menu'],
          },
        },
      },
    },
    base: '/',
    plugins: [react(), eslint({ fix: true }) as PluginOption, tsconfigPaths(), tailwindcss(), routeHeads()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 3000,
    },
    preview: {
      host: '0.0.0.0',
      port: 8000,
    },
  }
})
