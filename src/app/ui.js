import Link from 'next/link'
import { profile } from '@/content'

const year = new Date().getFullYear()

const iconProps = {
  viewBox: '0 0 24 24',
  width: 18,
  height: 18,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

// My MS monogram, drawn with two strokes. It is also the favicon (see icon.svg).
export const Logo = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M11 47V20l8.5 13L28 20v27" />
    <path d="M52 26C50.5 20.5 38.5 20 38.5 27.5c0 7 14.5 4.5 14.5 12.5S40.5 49 38 43" />
  </svg>
)

export const ArrowIcon = () => (
  <svg {...iconProps}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const ArrowLeftIcon = () => (
  <svg {...iconProps}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
)
export const ArrowUpRightIcon = () => (
  <svg {...iconProps}><path d="M7 17 17 7M8 7h9v9" /></svg>
)
export const MailIcon = () => (
  <svg {...iconProps}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
)
export const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
)

export const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

export const pad = (number) => String(number).padStart(2, '0')

export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <span className="blob blob-a" />
      <span className="blob blob-b" />
      <span className="blob blob-c" />
      <span className="spotlight" />
    </div>
  )
}

const navLinks = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['education', 'Education'],
]

// Three floating pieces: the brand chip (its ring fills as you scroll), a numbered dock whose
// highlight slides to the section you are reading, and a contact button.
export function SiteNav() {
  return (
    <header className="nav">
      <Link href="/#top" className="brand">
        <span className="monogram"><span><Logo /></span></span>
        <span className="brand-text">
          <strong>{profile.name}</strong>
          <small>{profile.role.split(' | ')[0]}</small>
        </span>
      </Link>

      <nav className="dock" aria-label="Sections">
        <span className="dock-pill" aria-hidden="true" />
        {navLinks.map(([id, label], index) => (
          <Link key={id} href={`/#${id}`}>
            <i>{pad(index + 1)}</i>
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      <Link href="/#contact" className="nav-cta">
        <span>Let&apos;s talk</span>
        <ArrowUpRightIcon />
      </Link>
    </header>
  )
}

export function SiteFooter() {
  const featured = profile.projects.filter(({ group }) => group === 'work')
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="label">( Get in touch )</p>
        <a className="foot-mail" href={`mailto:${profile.email}`}>
          <span>{profile.email}</span>
          <ArrowUpRightIcon />
        </a>

        <div className="foot-cols">
          <nav aria-label="Pages">
            <h3>Pages</h3>
            <ul>
              {navLinks.map(([id, label]) => (
                <li key={id}><Link href={`/#${id}`}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Projects">
            <h3>Work</h3>
            <ul>
              {featured.map(({ slug, title }) => (
                <li key={slug}><Link href={`/projects/${slug}`}>{title}</Link></li>
              ))}
              <li><Link href="/#projects" className="foot-all">All projects →</Link></li>
            </ul>
          </nav>
          <nav aria-label="Elsewhere">
            <h3>Elsewhere</h3>
            <ul>
              <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={`mailto:${profile.email}`}>Email</a></li>
            </ul>
          </nav>
        </div>

        <div className="foot-bar">
          <span className="foot-brand">
            <b><Logo /></b>
            © {year} {profile.name}
          </span>
          <span className="foot-note">Built with Next.js, one section at a time.</span>
          <a className="foot-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
      <p className="foot-mark" aria-hidden="true">Safeer</p>
    </footer>
  )
}
