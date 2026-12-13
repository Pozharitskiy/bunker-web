import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BunkerPage from '@/components/BunkerPage'
import GuidePage from '@/components/GuidePage'
import { GUIDES } from '@/lib/guides'
import { BUNKER_META, PAGE_IDS, PATHS, pageIdForPath, pageMetadata, type RouteLang } from '@/lib/seo'

// Only the translated pages listed in PATHS exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return (['es', 'fr'] as const).flatMap(lang =>
    PAGE_IDS.map(id => ({ lang, slug: PATHS[id][lang].split('/').slice(2) }))
  )
}

type Props = { params: Promise<{ lang: string; slug: string[] }> }

async function resolve(params: Props['params']) {
  const { lang, slug } = await params
  const id = pageIdForPath(`/${lang}/${slug.join('/')}`)
  if (!id) notFound()
  return { id, lang: lang as RouteLang }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, lang } = await resolve(params)
  const { title, description } = id === 'bunker' ? BUNKER_META[lang] : GUIDES[id][lang]
  return pageMetadata(id, lang, title, description)
}

export default async function LocalizedPage({ params }: Props) {
  const { id, lang } = await resolve(params)
  return id === 'bunker' ? <BunkerPage lang={lang} /> : <GuidePage id={id} lang={lang} />
}
