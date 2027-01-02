/** The ad campaign in a page's query string, or null when there is none. */
export function campaignFrom(search: string): string | null {
  const campaign = new URLSearchParams(search).get('utm_source')
  return campaign && /^[\w-]{1,30}$/.test(campaign) ? campaign : null
}

/** The counter drops query strings, so an ad visit gets its own path:
 *  /bunker?utm_source=ig_ad is counted as /bunker/from/ig_ad.
 *  Room codes in /join/<code> are left out. */
export function countedUrl(href: string): string {
  const url = new URL(href)
  const campaign = campaignFrom(url.search)
  url.search = ''
  url.hash = ''
  if (url.pathname.startsWith('/join/')) url.pathname = '/join'
  if (campaign) url.pathname = `${url.pathname.replace(/\/$/, '')}/from/${campaign}`
  return url.toString()
}

/** Path under which a tap on an App Store button is counted. */
export function storeTapPath(search: string): string {
  return `/store-tap/${campaignFrom(search) ?? 'direct'}`
}
