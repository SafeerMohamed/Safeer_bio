import { profile } from '@/content'
import './globals.css'

export const metadata = {
  title: `${profile.name} · Portfolio`,
  description: profile.intro,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  )
}
