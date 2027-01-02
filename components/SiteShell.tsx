import type { ReactNode } from 'react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import CampaignLinks from '@/components/CampaignLinks'
import SiteAnalytics from '@/components/SiteAnalytics'
import { LangProvider } from '@/lib/i18n'
import { fontVariables } from '@/lib/fonts'
import type { RouteLang } from '@/lib/seo'

/** The document around every page. Two root layouts share it because <html
 *  lang> has to match the language of the URL. */
export default function SiteShell({ lang, children }: { lang: RouteLang; children: ReactNode }) {
  return (
    <html lang={lang} className={fontVariables}>
      <body>
        <LangProvider routeLang={lang}>
          <NavBar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CampaignLinks />
          <SiteAnalytics />
        </LangProvider>
      </body>
    </html>
  )
}
