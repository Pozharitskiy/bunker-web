import Link from 'next/link'
import { GUIDE_LINKS } from '@/lib/guideLinks'
import { PATHS } from '@/lib/seo'
import { GAMES, PRINCIPLES, STUDIO_EMAIL, STUDIO_NAME, type Game } from '@/lib/studio'
import { AppleLogo } from '@/components/AppleLogo'

/**
 * The studio page. The cast of Bunker leans over the top edge of the first
 * game card, so the hero and the work are one picture. Each game owns a
 * colour; the page itself is only dark ground and yellow name tags.
 */

const JOBS = [
  { label: 'Clown', left: '3%', top: '2%', turn: -6 },
  { label: 'Undertaker', left: '37%', top: '-7%', turn: 3 },
  { label: 'Fitness trainer', left: '67%', top: '3%', turn: 5 },
  { label: 'Heart surgeon', left: '9%', top: '86%', turn: -4, red: true },
  { label: 'Somebody’s granny', left: '54%', top: '89%', turn: 3 },
]

function BunkerStage() {
  return (
    <>
      <img className="screen" src="/art/screen-intro.webp" alt="Bunker on an iPhone: a player's secret character cards and the speech timer" width={540} height={1174} loading="lazy" style={{ width: 'min(62%, 270px)', right: '6%', top: '9%', rotate: '5deg' }} />
      <img className="figure" src="/art/surgeon.webp" alt="" width={560} height={1031} loading="lazy" style={{ height: '88%', width: 'auto', maxWidth: 'none', left: '-4%', bottom: '-7%' }} />
    </>
  )
}

function GamePanel({ game }: { game: Game }) {
  const live = game.status === 'live' && game.storeUrl
  return (
    <article className="panel game" style={{ ['--panel' as string]: game.panel }}>
      <div className="game-card">
        <div className="game-head">
          <img src={game.icon} alt="" width={68} height={68} />
          <div>
            <h3>{game.name}</h3>
            <p>{game.players}</p>
          </div>
        </div>
        <p className="game-pitch">{game.pitch}</p>
        <p className="game-body">{game.body}</p>
        <div className="btn-row">
          {live ? (
            <a className="btn-cta" href={game.storeUrl}>
              <AppleLogo /> App Store
            </a>
          ) : (
            <span className="game-status">Coming to the App Store</span>
          )}
          <Link className="btn-ghost" href={game.href}>How it plays</Link>
        </div>
      </div>
      <div className={`game-stage${game.id === 'bunker' ? '' : ' game-stage-wide'}`}>
        {game.id === 'bunker' ? (
          <BunkerStage />
        ) : (
          <img className="game-poster" src="/art/mafia-poster.webp" alt="A detective and a werewolf back to back at night" width={1400} height={933} loading="lazy" />
        )}
      </div>
    </article>
  )
}

export default function StudioPage() {
  const bunker = GAMES[0]
  return (
    <>
      <section className="hero wrap">
        <img className="float" src="/art/radiation.webp" alt="" width={260} height={265} style={{ width: 'clamp(54px, 8vw, 112px)', left: '3%', top: '16%', rotate: '-14deg' }} />
        <img className="float" src="/art/can.webp" alt="" width={240} height={354} style={{ width: 'clamp(40px, 6vw, 84px)', right: '4%', top: '44%', rotate: '13deg', animationDelay: '-3s' }} />
        <div className="hero-copy">
          <h1 className="display display-xl">
            One phone. A&nbsp;room full of <span className="tag">liars.</span>
          </h1>
          <p>We make party games you play by passing a single phone around the table. Nobody else has to download a thing.</p>
          <div className="btn-row">
            <a className="btn-cta" href={bunker.storeUrl}><AppleLogo /> Get Bunker free</a>
            {GAMES.length > 1
              ? <a className="btn-ghost" href="#games">See the games</a>
              : <Link className="btn-ghost" href={bunker.href}>How it plays</Link>}
          </div>
        </div>
        <div className="cast">
          <img src="/art/crowd.webp" alt="The cast of Bunker: a clown, an undertaker, a fitness trainer, a surgeon and a grandmother, all plotting" width={1400} height={948} fetchPriority="high" />
          {JOBS.map(j => (
            <span key={j.label} className={`job${j.red ? ' job-red' : ''}`} style={{ left: j.left, top: j.top, rotate: `${j.turn}deg` }} aria-hidden="true">
              {j.label}
            </span>
          ))}
        </div>
      </section>

      <section id="games" className="wrap" style={{ position: 'relative', zIndex: 2 }}>
        <h2 className="sr-only">{GAMES.length > 1 ? 'Our games' : 'Our game'}</h2>
        <div className="games">
          {GAMES.map(game => <GamePanel key={game.id} game={game} />)}
        </div>
      </section>

      <section className="wrap block">
        <h2 className="display display-l">How a round of Bunker goes</h2>
        <div className="story">
          <div className="panel" style={{ ['--panel' as string]: 'var(--blue)' }}>
            <h3 style={{ color: 'var(--ink)' }}>You kick out the surgeon.</h3>
            <img src="/art/doctor.webp" alt="A surgeon sitting outside the bunker door in the snow" width={800} height={800} loading="lazy" />
          </div>
          <div className="panel" style={{ ['--panel' as string]: 'var(--amber)' }}>
            <h3 style={{ color: 'var(--ink)' }}>You keep the clown.</h3>
            <img src="/art/clown-chair.webp" alt="A clown relaxing in an armchair inside the bunker" width={800} height={800} loading="lazy" />
          </div>
          <div className="panel" style={{ ['--panel' as string]: 'var(--green)' }}>
            <h3>He had a banana.</h3>
            <img className="story-cut" src="/art/clown-banana.webp" alt="The clown proudly holding up a banana" width={700} height={1065} loading="lazy" />
          </div>
        </div>
      </section>

      <section id="studio" className="wrap block">
        <h2 className="display display-l">House <span className="tag">rules</span></h2>
        <div className="rules">
          {PRINCIPLES.map(p => (
            <article key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap block">
        <h2 className="display display-l">Before game night</h2>
        <ul className="reads">
          {GUIDE_LINKS.en.map(g => (
            <li key={g.id}>
              <Link href={PATHS[g.id].en}>
                {g.label}
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block">
        <div className="panel shout" style={{ ['--panel' as string]: 'var(--red)' }}>
          <div className="shout-copy">
            <h2 className="display display-l">Got thrown out? Complain here.</h2>
            <p>{STUDIO_NAME} is one person making games for other people&apos;s living rooms. That person reads every message.</p>
            <a className="mail" href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
          </div>
          <div className="shout-art">
            <img src="/art/kick.webp" alt="A clown flying out of the bunker while everyone inside waves goodbye" width={800} height={1200} loading="lazy" />
          </div>
        </div>
      </section>
    </>
  )
}
