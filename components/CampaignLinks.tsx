'use client'

import { useEffect } from 'react'
import { campaignStoreUrl } from '@/lib/seo'

/** Tags App Store links with the campaign the visitor came from, so installs
 *  from ads show up in App Store Connect. Runs just before the link is used,
 *  so it covers every store link on the page, whenever it was rendered. */
export default function CampaignLinks() {
  useEffect(() => {
    const search = window.location.search
    const tag = (event: Event) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null
      const tagged = link?.href ? campaignStoreUrl(link.href, search) : null
      if (link && tagged) link.href = tagged
    }
    document.addEventListener('pointerdown', tag, true)
    document.addEventListener('click', tag, true)
    return () => {
      document.removeEventListener('pointerdown', tag, true)
      document.removeEventListener('click', tag, true)
    }
  }, [])
  return null
}
