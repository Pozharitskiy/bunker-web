import BunkerPage from '@/components/BunkerPage'
import { BUNKER_META, pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('bunker', 'en', BUNKER_META.en.title, BUNKER_META.en.description)

export default function Page() {
  return <BunkerPage lang="en" />
}
