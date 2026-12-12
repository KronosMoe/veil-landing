import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const origin = 'https://veil.in.th'
const paths = ['/', '/pricing', '/contact', '/terms-of-service', '/privacy-policy']

for (const path of paths) {
  test(`build serves one Thai-default canonical URL for ${path}`, async () => {
    const directory = path === '/' ? '' : path
    const html = await readFile(new URL(`../../dist${directory}/index.html`, import.meta.url), 'utf8')

    if (directory) {
      const extensionless = await readFile(new URL(`../../dist${directory}.html`, import.meta.url), 'utf8')
      assert.equal(extensionless, html)
    }
    assert.ok(html.includes('<html lang="th">'))
    assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`))
    assert.ok(html.includes('property="og:locale" content="th_TH"'))
    assert.match(/<title[^>]*>(.*?)<\/title>/.exec(html)?.[1] ?? '', /[\u0E00-\u0E7F]/)
    assert.doesNotMatch(html, /hreflang=/)
  })
}

test('sitemap lists pricing and omits separate English pages', async () => {
  const sitemap = await readFile(new URL('../../dist/sitemap.xml', import.meta.url), 'utf8')
  assert.ok(sitemap.includes(`<loc>${origin}/pricing</loc>`))
  assert.doesNotMatch(sitemap, /<loc>https:\/\/veil\.in\.th\/en(?:\/|<)/)
})
