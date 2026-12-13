import type { MetadataRoute } from 'next'
import { PAGE_IDS, PATHS, ROUTE_LANGS, SITE_URL, languageAlternates } from '@/lib/seo'
import { MAFIA_HIDDEN } from '@/lib/studio'

const PLAIN = [
  '/', '/support', '/privacy', '/terms',
  ...(MAFIA_HIDDEN ? [] : ['/mafia/support', '/mafia/privacy', '/mafia/terms']),
]

export default function sitemap(): MetadataRoute.Sitemap {
  const translated = PAGE_IDS.flatMap(id => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(id)).map(([l, path]) => [l, SITE_URL + path])
    )
    return ROUTE_LANGS.map(l => ({ url: SITE_URL + PATHS[id][l], alternates: { languages } }))
  })
  return [...translated, ...PLAIN.map(path => ({ url: SITE_URL + path }))]
}
