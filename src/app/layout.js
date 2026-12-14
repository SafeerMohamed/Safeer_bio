import { Inter, Instrument_Serif, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import { profile } from '@/content'
import './globals.css'

const body = Inter({ subsets: ['latin'], variable: '--font-body' })
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' })

const title = `${profile.name} · Portfolio`

// The address used in link previews. Set NEXT_PUBLIC_SITE_URL for a custom domain;
// on Vercel the production address is picked up automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.intro,
  openGraph: {
    title,
    description: profile.intro,
    siteName: title,
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${body.variable} ${display.variable} ${mono.variable} ${serif.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
