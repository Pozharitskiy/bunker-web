import type { Metadata } from 'next'
import '../globals.css'
import SiteShell from '@/components/SiteShell'
import { SITE_URL } from '@/lib/seo'
import { STUDIO_NAME, STUDIO_TAGLINE } from '@/lib/studio'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${STUDIO_NAME} — party games for one phone`,
    // Game pages set their own title; this keeps the studio behind it.
    template: `%s · ${STUDIO_NAME}`,
  },
  description: STUDIO_TAGLINE,
  authors: [{ name: STUDIO_NAME }],
  // Relative on purpose: Next resolves it against each page's own path.
  alternates: { canonical: './' },
  openGraph: {
    title: `${STUDIO_NAME} — party games for one phone`,
    description: STUDIO_TAGLINE,
    siteName: STUDIO_NAME,
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: '/app-icon.jpg',
    apple: '/app-icon.jpg',
  },
}

export const viewport = {
  themeColor: '#0b0710',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>
}
