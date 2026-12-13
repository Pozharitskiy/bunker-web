import type { Metadata } from 'next'
import '../globals.css'
import SiteShell from '@/components/SiteShell'
import { SITE_URL, type RouteLang } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: '/app-icon.jpg', apple: '/app-icon.jpg' },
}

export const viewport = {
  themeColor: '#0b0710',
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  return <SiteShell lang={lang as RouteLang}>{children}</SiteShell>
}
