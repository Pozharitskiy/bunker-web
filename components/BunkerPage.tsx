import BunkerLanding from '@/components/BunkerLanding'
import { APP_STORE_URL, BUNKER_META, PATHS, SITE_URL, jsonLd, type RouteLang } from '@/lib/seo'
import { STUDIO_NAME } from '@/lib/studio'

export default function BunkerPage({ lang }: { lang: RouteLang }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'Bunker: Survival Party Game',
    description: BUNKER_META[lang].description,
    inLanguage: lang,
    url: SITE_URL + PATHS.bunker[lang],
    image: `${SITE_URL}/app-icon.jpg`,
    operatingSystem: 'iOS',
    applicationCategory: 'GameApplication',
    installUrl: APP_STORE_URL,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: STUDIO_NAME, url: SITE_URL },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      <BunkerLanding />
    </>
  )
}
