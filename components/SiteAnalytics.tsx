'use client'

import { useEffect } from 'react'
import { pageview } from '@vercel/analytics'
import { Analytics } from '@vercel/analytics/next'
import { countedUrl, storeTapPath } from '@/lib/analytics'

/** Cookie-free visit counter. Taps on App Store buttons are counted as visits
 *  to /store-tap/…, because custom events need a paid Vercel plan. */
export default function SiteAnalytics() {
  useEffect(() => {
    const count = (event: Event) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null
      if (!link?.href || new URL(link.href).host !== 'apps.apple.com') return
      const path = storeTapPath(window.location.search)
      pageview({ route: path, path })
    }
    document.addEventListener('click', count, true)
    return () => document.removeEventListener('click', count, true)
  }, [])
  return <Analytics beforeSend={event => ({ ...event, url: countedUrl(event.url) })} />
}
