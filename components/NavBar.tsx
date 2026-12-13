'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef, useState, useEffect } from 'react'
import { useLang, langLabels, type Lang } from '@/lib/i18n'
import { PATHS, pageIdForPath, type RouteLang } from '@/lib/seo'
import { GAMES, MAFIA_HIDDEN, STUDIO_NAME } from '@/lib/studio'

export default function NavBar() {
  const pathname = usePathname()
  const { lang, routeLang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)
  const dropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Where a translated page exists the picker goes to its URL; otherwise it
  // only swaps the interface text, as it always did.
  const pickLang = (code: Lang) => {
    setLang(code)
    setOpen(false)
    const id = pageIdForPath(pathname)
    if (!id) return
    const target = PATHS[id][code as RouteLang] ?? PATHS[id].en
    if (target !== pathname) window.location.assign(target)
  }

  // Catalogue-level, not Bunker-level: the site is a studio's now, and the
  // legal pages it used to carry up here live in the footer where they
  // belong. Left in English deliberately — the translated strings describe
  // Bunker's own pages, and the studio layer has no translations of its own.
  const navLinks = [
    ...(GAMES.length > 1 ? [{ href: '/#games', label: 'Games' }] : []),
    { href: PATHS.bunker[routeLang], label: 'Bunker' },
    ...(MAFIA_HIDDEN ? [] : [{ href: '/mafia/support', label: 'Mafia' }]),
    { href: '/support', label: t.nav.support },
  ]

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main">
        <Link href="/" className="brand" aria-label={`${STUDIO_NAME} — home`}>
          One<span className="tag">Phone</span>Games
        </Link>

        <ul className="site-links">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
            </li>
          ))}
        </ul>

        <div ref={dropRef} className="lang">
          <button
            type="button"
            className="lang-btn"
            aria-label="Language"
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
            onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}
          >
            {lang.toUpperCase()}
            <svg width="10" height="10" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true"><path d="M0 2l4 4 4-4z" /></svg>
          </button>
          {open && (
            <div className="lang-menu">
              {langLabels.map(({ code, label }) => (
                <button key={code} type="button" aria-pressed={lang === code} onClick={() => pickLang(code)}>{label}</button>
              ))}
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
