import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const read = (file) => readFileSync(`dist/${file}`, 'utf8')
const origin = 'https://veil.in.th'
assert.ok(read('robots.txt').includes(`Sitemap: ${origin}/sitemap.xml`))
const locations = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
const pages = readdirSync('dist', { recursive: true }).filter((file) => file.endsWith('.html') && file !== '404.html')
assert.ok(pages.includes('blog/releases.html'))
const redirects = read('_redirects').split('\n')
const urls = pages.map((file) => {
  const route = file === 'index.html' ? '/' : '/' + file.slice(0, -5)
  const url = origin + route
  const html = read(file)
  assert.deepEqual(html.match(/<link rel="canonical" href="[^"]+"/g), [`<link rel="canonical" href="${url}"`])
  assert.match(html, /name="robots" content="index, follow/)
  assert.doesNotMatch(html, /noindex/i)
  const title = html.match(/<title[^>]*>([^<]+)<\/title>/)?.[1]
  assert.ok(title && html.includes(`<h1>${title}</h1>`), file)
  assert.ok(redirects.includes(`/en${route} ${route} 301`))
  if (route !== '/') assert.ok(redirects.includes(`${route}/ ${route} 301`))
  return url
})
assert.deepEqual(locations.sort(), urls.sort())
assert.match(read('404.html'), /name="robots" content="noindex, follow"/)
assert.doesNotMatch(read('404.html'), /rel="canonical"/)
