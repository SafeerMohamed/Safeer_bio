import { ImageResponse } from 'next/og'
import { profile } from '@/content'

// Shared drawing code for the preview images shown when a page is shared
// on WhatsApp, LinkedIn and others. Used by the opengraph-image.js files.
export const size = { width: 1200, height: 630 }

const initials = profile.name.split(' ').map((word) => word[0]).join('')
const gradient = 'linear-gradient(120deg, #22d3ee, #818cf8 50%, #e879f9)'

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
          color: '#eef2ff',
          backgroundColor: '#060914',
          backgroundImage:
            'radial-gradient(circle at 8% 0%, rgba(34, 211, 238, 0.28), transparent 45%), radial-gradient(circle at 100% 10%, rgba(129, 140, 248, 0.34), transparent 50%), radial-gradient(circle at 60% 120%, rgba(232, 121, 249, 0.24), transparent 50%)',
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
              color: '#060914',
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            {initials}
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#9aa6bf' }}>{kicker}</div>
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
          <div style={{ display: 'flex', marginTop: 20, fontSize: 40, color: '#67e8f9' }}>{subtitle}</div>
          <div style={{ display: 'flex', marginTop: 24, maxWidth: 980, fontSize: 28, lineHeight: 1.4, color: '#9aa6bf' }}>
            {text}
          </div>
        </div>

        <div style={{ display: 'flex', width: 220, height: 10, borderRadius: 5, backgroundImage: gradient }} />
      </div>
    ),
    size,
  )
}
