import { ImageResponse } from 'next/og'
import { profile } from '@/content'

// Shared drawing code for the preview images shown when a page is shared
// on WhatsApp, LinkedIn and others. Used by the opengraph-image.js files.
export const size = { width: 1200, height: 630 }

const gradient = 'linear-gradient(120deg, #c6f55f, #2dd4bf)'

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
          color: '#e9eef6',
          backgroundColor: '#0a0d12',
          backgroundImage:
            'radial-gradient(circle at 8% 0%, rgba(198, 245, 95, 0.2), transparent 45%), radial-gradient(circle at 100% 10%, rgba(45, 212, 191, 0.22), transparent 50%), radial-gradient(circle at 60% 120%, rgba(96, 165, 250, 0.14), transparent 50%)',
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
            }}
          >
            <svg width="54" height="54" viewBox="0 0 64 64" fill="none" stroke="#0a0d12" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 47V20l8.5 13L28 20v27" />
              <path d="M52 26C50.5 20.5 38.5 20 38.5 27.5c0 7 14.5 4.5 14.5 12.5S40.5 49 38 43" />
            </svg>
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#8e99ab' }}>{kicker}</div>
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
          <div style={{ display: 'flex', marginTop: 20, fontSize: 40, color: '#c6f55f' }}>{subtitle}</div>
          <div style={{ display: 'flex', marginTop: 24, maxWidth: 980, fontSize: 28, lineHeight: 1.4, color: '#8e99ab' }}>
            {text}
          </div>
        </div>

        <div style={{ display: 'flex', width: 220, height: 10, borderRadius: 5, backgroundImage: gradient }} />
      </div>
    ),
    size,
  )
}
