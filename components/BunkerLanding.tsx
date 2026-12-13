'use client'

import { AppleLogo } from '@/components/AppleLogo'
import { useLang, Lang } from '@/lib/i18n'
import { APP_STORE_URL } from '@/lib/seo'
import { WORLD_ART, WORLD_NAMES, WORLDS_NOTE } from '@/lib/worlds'

const galleryTitle: Record<Lang, string> = {
  en: 'INSIDE THE APP',
  ru: 'ВНУТРИ ПРИЛОЖЕНИЯ',
  pl: 'WEWNĄTRZ APLIKACJI',
  de: 'EINBLICK IN DIE APP',
  fr: "À L'INTÉRIEUR DE L'APP",
  es: 'DENTRO DE LA APP',
  it: "DENTRO L'APP",
  pt: 'DENTRO DO APP',
  tr: 'UYGULAMANIN İÇİ',
  zh: '应用内截图',
  ja: 'アプリの中身',
  ko: '앱 미리보기',
  ar: 'داخل التطبيق',
}

// The wordmark alone tells a search engine nothing about what this is.
const headingTail: Partial<Record<Lang, string>> = {
  en: 'Survival party game',
  es: 'Juego de fiesta de supervivencia',
  fr: 'Jeu de soirée de survie',
}

/** Languages the store screenshots exist in; the rest see the English set. */
const SHOT_LANGS: Lang[] = ['en', 'es', 'fr', 'de', 'it', 'pl', 'pt', 'ru']

/** One prop from the game per feature, in the order of features.items. */
const CELLS = [
  { art: 'world-nuclear', w: 360, h: 355, cls: 'cell-wide cell-violet' },
  { art: 'masks', w: 300, h: 193, cls: 'cell-slim' },
  { art: 'card-profile', w: 260, h: 266, cls: 'cell-slim' },
  { art: 'card-hobby', w: 260, h: 262, cls: 'cell-wide cell-green' },
  { art: 'radiation', w: 260, h: 265, cls: '' },
  { art: 'can', w: 240, h: 354, cls: '' },
]

const SHOT_ALT = [
  'Five characters crammed into the bunker door: who gets kicked out?',
  'A surgeon with kleptomania and her secret cards',
  'A clown is voted out of the bunker',
  'The heart surgeon left outside in the snow',
  'The clown relaxing inside the bunker',
  'The clown and his baggage card: a banana for later',
  'One phone for 4 to 12 friends',
  'Five scenarios to choose from',
]

/** The shared strings are stored in capitals; these headings are not. */
function sentence(s: string, lang: Lang) {
  const lower = s.toLocaleLowerCase(lang)
  const i = lower.search(/\p{L}/u)
  const text = i < 0 ? lower : lower.slice(0, i) + lower[i].toLocaleUpperCase(lang) + lower.slice(i + 1)
  return text.replace(/\bapp\b/gu, lang === 'de' ? 'App' : 'app')
}

export default function BunkerLanding() {
  const { t, lang } = useLang()
  const shots = SHOT_LANGS.includes(lang) ? lang : 'en'

  return (
    <>
      <section className="wrap">
        <div className="panel bunker-hero on-bright">
          <div className="bunker-hero-copy">
            <h1 className="display display-xl">
              Bunker
              {headingTail[lang] && <small>{headingTail[lang]}</small>}
            </h1>
            <p>{t.hero.subtitle}</p>
            <div className="btn-row">
              <a href={APP_STORE_URL} className="btn-cta"><AppleLogo /> {t.hero.cta}</a>
            </div>
          </div>
          <img src="/art/cast.webp" alt="" width={1000} height={1000} fetchPriority="high" />
        </div>
      </section>

      <section id="how" className="wrap block">
        <h2 className="display display-l">{sentence(t.features.sectionTitle, lang)}</h2>
        <div className="bento">
          {t.features.items.map((f, i) => (
            <div className={`cell ${CELLS[i].cls}`} key={f.title}>
              <div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
              <img src={`/art/${CELLS[i].art}.webp`} alt="" width={CELLS[i].w} height={CELLS[i].h} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="wrap block">
        <ul className="worlds">
          {WORLD_ART.map((id, i) => (
            <li key={id}>
              <img src={`/art/world-${id}.webp`} alt="" width={360} height={400} loading="lazy" />
              {WORLD_NAMES[lang][i]}
            </li>
          ))}
        </ul>
        <p className="worlds-note">{WORLDS_NOTE[lang]}</p>
      </section>

      <section className="block">
        <div className="wrap" style={{ marginBottom: 'clamp(1.6rem, 3vw, 2.4rem)' }}>
          <h2 className="display display-l">{sentence(galleryTitle[lang], lang)}</h2>
        </div>
        <div className="shots-track" tabIndex={0} role="region" aria-label={galleryTitle[lang]}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
            <img key={n} src={`/shots/${shots}/${n}.webp`} alt={SHOT_ALT[n - 1]} width={540} height={1174} loading="lazy" />
          ))}
        </div>
      </section>

      <section className="wrap block">
        <div className="panel shout on-bright" style={{ ['--panel' as string]: 'var(--red)' }}>
          <div className="shout-copy">
            <h2 className="display display-l">{sentence(t.cta.title, lang)}</h2>
            <p>{t.cta.body}</p>
            <a href={APP_STORE_URL} className="btn-cta"><AppleLogo /> {t.cta.button}</a>
          </div>
          <div className="shout-art">
            <img src="/art/kick.webp" alt="" width={800} height={1200} loading="lazy" />
          </div>
        </div>
      </section>
    </>
  )
}
