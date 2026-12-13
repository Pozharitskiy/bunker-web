import { Onest, Rubik } from 'next/font/google'

// Served from our own domain. Rubik is the face on the Bunker store
// screenshots, so the site and the listing speak in the same voice; Onest
// carries running text. Both cover Cyrillic.
const rubik = Rubik({ subsets: ['latin', 'latin-ext', 'cyrillic'], weight: ['700', '900'], variable: '--font-rubik', display: 'swap' })
const onest = Onest({ subsets: ['latin', 'latin-ext', 'cyrillic'], variable: '--font-onest', display: 'swap' })

export const fontVariables = `${rubik.variable} ${onest.variable}`
