/**
 * Universal links for Bunker's online rooms: https://onephonegames.app/join/<code>
 * opens the app straight into the room when it is installed. Apple fetches this file
 * through its CDN, so it must answer 200 with JSON on the bare domain, no redirect.
 * Check after deploying:
 *   curl -sI https://onephonegames.app/.well-known/apple-app-site-association
 *   curl -s https://app-site-association.cdn-apple.com/a/v1/onephonegames.app
 */
export const dynamic = 'force-static'

const AASA = {
  applinks: {
    details: [
      {
        appIDs: ['3T56W3LNRU.com.dzianis.bunker'],
        components: [{ '/': '/join/*', comment: 'Bunker online room invite' }],
      },
    ],
  },
}

export function GET() {
  return Response.json(AASA, { headers: { 'Cache-Control': 'public, max-age=3600' } })
}
