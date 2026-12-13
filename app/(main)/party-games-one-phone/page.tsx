import GuidePage from '@/components/GuidePage'
import { GUIDES } from '@/lib/guides'
import { pageMetadata } from '@/lib/seo'

const guide = GUIDES['one-phone'].en

export const metadata = pageMetadata('one-phone', 'en', guide.title, guide.description)

export default function Page() {
  return <GuidePage id="one-phone" lang="en" />
}
