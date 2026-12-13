import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const dynamic = 'force-static'

/** The link preview for every page, rendered once at build time. The amber is
 *  the picture's own background, so the cast sits in the card without an edge. */
export async function GET() {
  const [cast, rubik] = await Promise.all([
    readFile(join(process.cwd(), 'public/art/og-cast.jpg')),
    readFile(join(process.cwd(), 'assets/rubik-black-latin.ttf')),
  ])
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#feb701', color: '#17100a', fontFamily: 'Rubik' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 570, paddingLeft: 64 }}>
          <div style={{ fontSize: 124, letterSpacing: -4, lineHeight: 1 }}>Bunker</div>
          <div style={{ fontSize: 46, letterSpacing: -1, lineHeight: 1.1, marginTop: 20 }}>Who gets kicked out?</div>
          <div style={{ display: 'flex', marginTop: 36 }}>
            <div style={{ background: '#17100a', color: '#ffffff', fontSize: 30, padding: '12px 22px', borderRadius: 14 }}>One phone, 4–12 players</div>
          </div>
        </div>
        <img src={`data:image/jpeg;base64,${cast.toString('base64')}`} width={630} height={630} alt="" />
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: 'Rubik', data: rubik, weight: 900, style: 'normal' }] }
  )
}
