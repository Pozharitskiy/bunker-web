import GuidePage from '@/components/GuidePage'
import { GUIDES } from '@/lib/guides'
import { pageMetadata } from '@/lib/seo'

const guide = GUIDES['mafia-like'].en

export const metadata = pageMetadata('mafia-like', 'en', guide.title, guide.description)

export default function Page() {
  return <GuidePage id="mafia-like" lang="en" />
}
