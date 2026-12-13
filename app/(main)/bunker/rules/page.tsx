import GuidePage from '@/components/GuidePage'
import { GUIDES } from '@/lib/guides'
import { pageMetadata } from '@/lib/seo'

const guide = GUIDES['rules'].en

export const metadata = pageMetadata('rules', 'en', guide.title, guide.description)

export default function Page() {
  return <GuidePage id="rules" lang="en" />
}
