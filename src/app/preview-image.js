import { ImageResponse } from 'next/og'
import { profile } from '@/content'

// Shared drawing code for the preview images shown when a page is shared
// on WhatsApp, LinkedIn and others. Used by the opengraph-image.js files.
export const size = { width: 1200, height: 630 }

const initials = profile.name.split(' ').map((word) => word[0]).join('')
const gradient = 'linear-gradient(120deg, #f2b84b, #ff7a59)'

export function previewImage({ kicker, title, subtitle, text }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          color: '#f3ece0',
          backgroundColor: '#100e0c',
          backgroundImage:
            'radial-gradient(circle at 8% 0%, rgba(242, 184, 75, 0.2), transparent 45%), radial-gradient(circle at 100% 10%, rgba(255, 122, 89, 0.22), transparent 50%), radial-gradient(circle at 60% 120%, rgba(156, 199, 168, 0.14), transparent 50%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 84,
              height: 84,
              borderRadius: 42,
              backgroundImage: gradient,
              color: '#100e0c',
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            {initials}
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#a39a8b' }}>{kicker}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 22 ? 68 : 100,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.05,
            }}
          >
            {title}
          </div>
          <div style={{ display: 'flex', marginTop: 20, fontSize: 40, color: '#f2b84b' }}>{subtitle}</div>
          <div style={{ display: 'flex', marginTop: 24, maxWidth: 980, fontSize: 28, lineHeight: 1.4, color: '#a39a8b' }}>
            {text}
          </div>
        </div>

        <div style={{ display: 'flex', width: 220, height: 10, borderRadius: 5, backgroundImage: gradient }} />
      </div>
    ),
    size,
  )
}
