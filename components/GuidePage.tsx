import Link from 'next/link'
import { GUIDES, GUIDE_IDS, GUIDE_UI, type GuideId } from '@/lib/guides'
import { APP_STORE_URL, PATHS, SITE_URL, jsonLd, type RouteLang } from '@/lib/seo'
import { STUDIO_NAME } from '@/lib/studio'

/** A long-form page. Server-rendered with no scroll animation: the text is
 *  the product here, so it is simply there when the page loads. */
export default function GuidePage({ id, lang }: { id: GuideId; lang: RouteLang }) {
  const guide = GUIDES[id][lang]
  const ui = GUIDE_UI[lang]
  const url = SITE_URL + PATHS[id][lang]
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.h1,
        description: guide.description,
        inLanguage: lang,
        mainEntityOfPage: url,
        image: `${SITE_URL}/og.png`,
        datePublished: guide.updated,
        dateModified: guide.updated,
        author: { '@type': 'Organization', name: STUDIO_NAME, url: SITE_URL },
        publisher: { '@type': 'Organization', name: STUDIO_NAME, url: SITE_URL },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Bunker', item: SITE_URL + PATHS.bunker[lang] },
          { '@type': 'ListItem', position: 2, name: guide.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <article className="guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
      <nav className="guide-crumb" aria-label="Breadcrumb">
        <Link href={PATHS.bunker[lang]}>Bunker</Link>
        <span aria-hidden="true">/</span>
        <span>{guide.nav}</span>
      </nav>
      <h1>{guide.h1}</h1>
      <p className="guide-intro">{guide.intro}</p>

      {guide.sections.map(s => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p?.map(p => <p key={p}>{p}</p>)}
          {s.steps && <ol>{s.steps.map(x => <li key={x}>{x}</li>)}</ol>}
          {s.list && <ul>{s.list.map(x => <li key={x}>{x}</li>)}</ul>}
          {s.games?.map(g => (
            <div className="guide-game" key={g.name}>
              <h3>{g.name}</h3>
              <p className="guide-meta">{g.meta}</p>
              <p>{g.body}</p>
            </div>
          ))}
        </section>
      ))}

      <aside className="guide-cta on-bright">
        <div>
          <p className="guide-cta-title">{ui.ctaTitle}</p>
          <p>{ui.ctaBody}</p>
          <a className="btn-cta" href={APP_STORE_URL}>{ui.ctaButton}</a>
        </div>
        <img src="/art/clown-banana.webp" alt="" width={700} height={1065} loading="lazy" />
      </aside>

      <section>
        <h2>{ui.faq}</h2>
        {guide.faqs.map(f => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>

      <nav className="guide-more" aria-label={ui.more}>
        <h2>{ui.more}</h2>
        <ul>
          {GUIDE_IDS.filter(x => x !== id).map(x => (
            <li key={x}><Link href={PATHS[x][lang]}>{GUIDES[x][lang].h1}</Link></li>
          ))}
        </ul>
      </nav>
    </article>
  )
}
