import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import eslint from 'vite-plugin-eslint2'
import tsconfigPaths from 'vite-tsconfig-paths'
import path from 'path'
import type { PluginOption } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { ROUTE_META } from './src/content/route-meta'

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

// Cloudflare Pages serves flat HTML files at extensionless URLs.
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
      const redirects = ['/en / 301', '/en/ / 301']
      const blog = '/blog/releases'
      const releaseRoutes: Record<string, { th: { title: string; description: string } }> = {
        [blog]: { th: { title: 'อัปเดต Veil', description: 'ฟีเจอร์ใหม่และการแก้ไขใน Veil แต่ละเวอร์ชัน' } },
      }
      mkdirSync(outDir + blog, { recursive: true })
      for (const file of readdirSync('src/content/releases')) {
        if (!file.endsWith('.th.md')) continue
        const version = file.slice(0, -6)
        const [title, ...body] = readFileSync('src/content/releases/' + file, 'utf8').split(/\r?\n/)
        const description = body.find((line) => line.trim() && !line.startsWith('#')) ?? title
        releaseRoutes[blog + '/' + version] = { th: { title: title.slice(2), description: description.slice(0, 160) } }
      }
      const sitemap = outDir + '/sitemap.xml'
      const entries = Object.keys(releaseRoutes)
        .map((route) => '  <url><loc>' + origin + route + '</loc></url>')
        .join('\n')
      writeFileSync(sitemap, readFileSync(sitemap, 'utf8').replace('</urlset>', entries + '\n</urlset>'))
      for (const [
        route,
        {
          th: { title, description },
        },
      ] of Object.entries({ ...ROUTE_META, ...releaseRoutes })) {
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
          .replace(/<h1>.*?<\/h1>/, () => `<h1>${escape(title)}</h1><p>${escape(description)}</p>`)
        const file = route === '/' ? '/index' : route
        writeFileSync(`${outDir}${file}.html`, html)
        if (route !== '/') {
          redirects.push(
            `${route}/ ${route} 301`,
            `${route}/index.html ${route} 301`,
            `/en${route} ${route} 301`,
            `/en${route}/ ${route} 301`,
          )
        }
      }
      writeFileSync(`${outDir}/_redirects`, redirects.join('\n') + '\n')

      // A top-level 404 disables Pages' automatic 200 fallback to the homepage.
      const missing = base
        .replace(/<[^>]+data-route-head[^>]*>(?:[^<]*<\/title>)?/g, '')
        .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
        .replace(
          '</head>',
          '<title data-route-head>ไม่พบหน้า — Veil</title><meta name="robots" content="noindex, follow" data-route-head></head>',
        )
        .replace(/<h1>.*?<\/h1>/, '<h1>ไม่พบหน้า — Veil</h1>')
      writeFileSync(`${outDir}/404.html`, missing)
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
