'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLang } from '@/lib/i18n'
import { STUDIO_NAME } from '@/lib/studio'
import { GUIDE_LINKS } from '@/lib/guideLinks'
import { PATHS, ROUTE_LANGS, pageIdForPath } from '@/lib/seo'

const SIGN_OFF = {
  en: ['Pass the phone. Trust', 'nobody.'],
  es: ['Pasa el móvil. No te fíes de', 'nadie.'],
  fr: ['Passe le téléphone. Ne crois', 'personne.'],
}

const LANG_NAME = { en: 'English', es: 'Español', fr: 'Français' }

export default function Footer() {
  const { t, routeLang } = useLang()
  const pageId = pageIdForPath(usePathname())

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <p className="display display-m" style={{ maxWidth: '10em' }}>{SIGN_OFF[routeLang][0]} <span className="tag">{SIGN_OFF[routeLang][1]}</span></p>
          {/* Real links, not menu buttons: this is how crawlers find the
              guides and the translations. */}
          <div className="footer-lists">
            <nav aria-label="Guides">
              {GUIDE_LINKS[routeLang].map(({ id, label }) => (
                <Link key={id} href={PATHS[id][routeLang]}>{label}</Link>
              ))}
            </nav>
            <nav aria-label="Legal">
              <Link href="/support">{t.footer.support}</Link>
              <Link href="/privacy">{t.footer.privacy}</Link>
              <Link href="/terms">{t.footer.terms}</Link>
            </nav>
            {pageId && (
              <nav aria-label="Language">
                {ROUTE_LANGS.filter(l => l !== routeLang).map(l => (
                  <a key={l} href={PATHS[pageId][l]} hrefLang={l} lang={l}>{LANG_NAME[l]}</a>
                ))}
              </nav>
            )}
          </div>
        </div>
        <p className="footer-note">© {new Date().getFullYear()} {STUDIO_NAME}. {t.footer.rights}</p>
      </div>
    </footer>
  )
}
