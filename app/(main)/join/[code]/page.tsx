import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AppleLogo } from '@/components/AppleLogo'
import { APP_STORE_ID, SITE_URL } from '@/lib/seo'

/**
 * Landing for a Bunker room invite. With the app installed iOS opens the app instead
 * (universal link, see app/.well-known/apple-app-site-association), so this page is
 * what a friend without Bunker sees: the code, the App Store and a way back into the app.
 */

type Props = { params: Promise<{ code: string }> }

const ROOM_CODE = /^\d{6}$/

/** pt = provider token, ct = campaign: installs from invites show up in App Analytics. */
const STORE_URL = `https://apps.apple.com/app/apple-store/id${APP_STORE_ID}?pt=128864103&ct=online_join&mt=8`

async function roomCode(params: Props['params']) {
  const { code } = await params
  if (!ROOM_CODE.test(code)) notFound()
  return code
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const code = await roomCode(params)
  return {
    title: `Join room ${code} — Bunker`,
    description: 'A friend invited you to a game of Bunker. Everyone plays on their own phone.',
    // Invites are one-off and private: keep them out of search results.
    robots: { index: false, follow: false },
    alternates: { canonical: null },
    // Safari's Smart App Banner: "Open" when installed, "Get" otherwise.
    itunes: { appId: APP_STORE_ID, appArgument: `${SITE_URL}/join/${code}` },
  }
}

export default async function JoinPage({ params }: Props) {
  const code = await roomCode(params)
  return (
    <div style={{ maxWidth: '560px', margin: '0 auto', padding: '5rem 1.5rem 6rem', textAlign: 'center' }}>
      <p style={{ opacity: 0.7, marginBottom: '0.5rem' }}>You are invited to a game of Bunker</p>
      <h1 style={{ fontSize: '1.4rem', marginBottom: '0.75rem' }}>Room code</h1>
      <p
        aria-label={`Room code ${code.split('').join(' ')}`}
        style={{ fontSize: 'clamp(2.6rem, 12vw, 4rem)', fontWeight: 800, letterSpacing: '0.3em', margin: '0 0 2rem' }}
      >
        {code}
      </p>
      <div className="btn-row" style={{ justifyContent: 'center' }}>
        <a href={STORE_URL} className="btn-cta"><AppleLogo /> Get Bunker</a>
        <a href={`bunkerparty://join/${code}`} className="btn-ghost">Already have it? Open the app</a>
      </div>
      <p style={{ opacity: 0.7, marginTop: '2rem', lineHeight: 1.5 }}>
        After installing, open Bunker, pick Many phones on the Players screen and enter the
        code. Everyone sees only their own card, argues out loud and votes on their phone.
      </p>
    </div>
  )
}
