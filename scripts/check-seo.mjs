/**
 * Checks what a crawler sees on every URL in the sitemap: status, title,
 * description, one h1, canonical, <html lang>, mutual hreflang, valid JSON-LD
 * and working internal links. Build and start the site first, then:
 *   npm run check:seo                       (http://localhost:3100)
 *   npm run check:seo -- https://host       (a deployed copy)
 * Built with NEXT_PUBLIC_SITE_URL, a local run also checks that the old
 * address forwards every page to the new one.
 */
import http from 'node:http'

const base = (process.argv[2] || 'http://localhost:3100').replace(/\/$/, '')
const problems = []
const bad = (path, msg) => problems.push(`${path}: ${msg}`)
const get = path => fetch(base + path, { redirect: 'manual' })
const decode = s => s.replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"')

const robots = await (await get('/robots.txt')).text()
if (!/Sitemap: https?:\/\//.test(robots)) bad('/robots.txt', 'no sitemap line')

const xml = await (await get('/sitemap.xml')).text()
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname)
if (paths.length < 15) bad('/sitemap.xml', `only ${paths.length} URLs`)

const seen = new Map()
const hreflang = new Map()
const links = new Set(['/og.png'])

for (const path of paths) {
  const res = await get(path)
  if (res.status !== 200) { bad(path, `status ${res.status}`); continue }
  const html = await res.text()
  const one = re => decode(html.match(re)?.[1] ?? '')

  const title = one(/<title>([^<]*)/)
  const desc = one(/<meta name="description" content="([^"]*)/)
  const canonical = one(/<link rel="canonical" href="([^"]*)/)
  const lang = one(/<html lang="([^"]*)/)
  const h1 = (html.match(/<h1[\s>]/g) || []).length

  if (!title) bad(path, 'no title')
  if (seen.has(title)) bad(path, `same title as ${seen.get(title)}`)
  seen.set(title, path)
  if (!desc) bad(path, 'no description')
  if (h1 !== 1) bad(path, `${h1} h1 tags`)
  if (!canonical || new URL(canonical).pathname !== path) bad(path, `canonical is "${canonical}"`)
  const want = path.match(/^\/(es|fr)\//)?.[1] ?? 'en'
  if (lang !== want) bad(path, `html lang is "${lang}", expected "${want}"`)

  const alts = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)]
  if (alts.length) {
    if (title.length > 65) bad(path, `title is ${title.length} characters`)
    if (desc.length > 165) bad(path, `description is ${desc.length} characters`)
    hreflang.set(path, alts.map(a => new URL(a[2]).pathname))
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(m[1]) } catch { bad(path, 'broken JSON-LD') }
  }
  for (const m of html.matchAll(/<a [^>]*href="(\/[^"#]*)/g)) links.add(m[1] || '/')
}

for (const [path, targets] of hreflang) {
  for (const t of targets) if (!hreflang.get(t)?.includes(path)) bad(path, `${t} does not link back`)
}
for (const link of links) {
  const { status } = await get(link)
  if (status !== 200) bad(link, `linked but answers ${status}`)
}
// A game that is not out yet must not leak, but App Review still needs its pages.
if (!paths.includes('/mafia/support')) {
  for (const path of ['/mafia/support', '/mafia/privacy', '/mafia/terms']) {
    const res = await get(path)
    if (res.status !== 200) bad(path, `status ${res.status}, App Review needs it`)
    if (!/<meta name="robots" content="noindex/.test(await res.text())) bad(path, 'hidden game without noindex')
    if (links.has(path)) bad(path, 'hidden game is linked from a public page')
  }
}
const missing = await get('/es/no-such-page')
if (missing.status !== 404) bad('/es/no-such-page', `status ${missing.status}, expected 404`)

const OLD_HOST = 'bunker-web-sigma.vercel.app'
const site = new URL(xml.match(/<loc>([^<]+)/)[1]).origin
if (base.startsWith('http://localhost')) {
  const moved = new URL(site).host !== OLD_HOST
  for (const path of ['/', '/privacy', '/terms', '/bunker', '/mafia/support']) {
    const res = await new Promise((ok, fail) =>
      http.get(base + path, { headers: { host: OLD_HOST } }, r => { r.resume(); ok(r) }).on('error', fail))
    if (moved) {
      const to = res.headers.location
      if (res.statusCode !== 308 || !to || new URL(to).href !== new URL(path, site).href) bad(path, `old address answers ${res.statusCode} ${to}`)
    } else if (res.statusCode !== 200) bad(path, `old address answers ${res.statusCode}`)
  }
}

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`SEO check passed: ${paths.length} pages, ${hreflang.size} with translations, ${links.size} links, ${site}`)
