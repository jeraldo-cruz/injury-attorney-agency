import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const base = (process.env.PAGES_BASE_PATH ?? '').replace(/^\/+|\/+$/g, '')
const prefix = base ? `/${base}/` : '/'
const entry = readFileSync('dist/index.html', 'utf8')
for (const route of ['about', 'services', 'case-studies', 'contact', 'privacy-policy', 'terms-of-service']) {
  assert.equal(readFileSync(join('dist', route, 'index.html'), 'utf8'), entry, `Missing or mismatched route: ${route}`)
}
assert.equal(readFileSync('dist/404.html', 'utf8'), entry)
assert.ok(existsSync('dist/.nojekyll'))
const assets = [...entry.matchAll(/(?:src|href)="([^"]+)"/g)]
  .map(([, url]) => url)
  .filter(url => url.includes('/assets/'))
assert.ok(assets.some(url => url.endsWith('.js')), 'Missing JS entry')
assert.ok(assets.some(url => url.endsWith('.css')), 'Missing CSS entry')
for (const url of assets) {
  assert.ok(url.startsWith(prefix + 'assets/'), `Wrong deployment base: ${url}`)
  assert.ok(existsSync(join('dist', url.slice(prefix.length))), `Missing asset: ${url}`)
}
console.log(`Verified seven page entries, fallback, and ${assets.length} asset links for base ${prefix}`)
