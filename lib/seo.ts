import type { Metadata } from 'next'
import { STUDIO_NAME } from './studio'

/**
 * The one place the public address lives. Canonicals, hreflang, the sitemap
 * and the share image are all built from it, so moving to a custom domain
 * means setting NEXT_PUBLIC_SITE_URL and redeploying.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://bunker-web-sigma.vercel.app').replace(/\/$/, '')

export const APP_STORE_ID = '6766305541'
export const APP_STORE_URL = `https://apps.apple.com/app/bunker-survival-party-game/id${APP_STORE_ID}`

/** Apple's provider token for the developer account; not a secret. */
const APP_STORE_PROVIDER = '128864103'

/** Store link that App Store Connect counts under the campaign the visitor
 *  arrived with (`utm_source`), or null when there is no usable campaign. */
export function campaignStoreUrl(href: string, search: string): string | null {
  const campaign = new URLSearchParams(search).get('utm_source')
  if (!campaign || !/^[\w-]{1,30}$/.test(campaign)) return null
  const url = new URL(href)
  if (url.host !== 'apps.apple.com') return null
  url.searchParams.set('pt', APP_STORE_PROVIDER)
  url.searchParams.set('ct', campaign)
  url.searchParams.set('mt', '8')
  return url.toString()
}

/** Languages with their own indexable URLs. The other ones in lib/i18n only
 *  swap text in the browser, which search engines never see. */
export const ROUTE_LANGS = ['en', 'es', 'fr'] as const
export type RouteLang = (typeof ROUTE_LANGS)[number]

export type PageId = 'bunker' | 'rules' | 'mafia-like' | 'one-phone'

export const PATHS: Record<PageId, Record<RouteLang, string>> = {
  bunker: { en: '/bunker', es: '/es/bunker', fr: '/fr/bunker' },
  rules: { en: '/bunker/rules', es: '/es/bunker/reglas', fr: '/fr/bunker/regles' },
  'mafia-like': { en: '/games-like-mafia', es: '/es/juegos-como-mafia', fr: '/fr/jeux-comme-loup-garou' },
  'one-phone': { en: '/party-games-one-phone', es: '/es/juegos-de-fiesta-movil', fr: '/fr/jeux-soiree-telephone' },
}

export const PAGE_IDS = Object.keys(PATHS) as PageId[]

/** Which translated page a URL belongs to, if any. */
export function pageIdForPath(path: string): PageId | undefined {
  return PAGE_IDS.find(id => ROUTE_LANGS.some(l => PATHS[id][l] === path))
}

export function languageAlternates(id: PageId): Record<string, string> {
  return { ...PATHS[id], 'x-default': PATHS[id].en }
}

const OG_LOCALE: Record<RouteLang, string> = { en: 'en_US', es: 'es_ES', fr: 'fr_FR' }

export function pageMetadata(id: PageId, lang: RouteLang, title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: PATHS[id][lang], languages: languageAlternates(id) },
    openGraph: {
      title,
      description,
      url: PATHS[id][lang],
      siteName: STUDIO_NAME,
      locale: OG_LOCALE[lang],
      type: id === 'bunker' ? 'website' : 'article',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Bunker: Survival Party Game' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
    itunes: { appId: APP_STORE_ID },
  }
}

export const BUNKER_META: Record<RouteLang, { title: string; description: string }> = {
  en: {
    title: 'Bunker: Survival Party Game for One Phone (4–12 Players)',
    description:
      'The world is ending and the bunker is too small. Bluff, argue and vote friends out in a party game for 4–12 players and one iPhone. Free to download.',
  },
  es: {
    title: 'Bunker: juego de fiesta para 4–12 jugadores y un móvil',
    description:
      'El mundo se acaba y en el búnker no cabéis todos. Miente, discute y vota a tus amigos en un juego de fiesta con un solo iPhone. Descarga gratis.',
  },
  fr: {
    title: 'Bunker : jeu de soirée pour 4 à 12 joueurs, un téléphone',
    description:
      "C'est la fin du monde et le bunker est trop petit. Bluffez, débattez et éliminez vos amis avec un seul iPhone. Téléchargement gratuit.",
  },
}

/** Escapes "<" so text can never close the script tag it is printed into. */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
