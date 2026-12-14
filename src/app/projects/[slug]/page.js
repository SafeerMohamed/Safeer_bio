import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { profile } from '@/content'
import { projectStats } from '@/project-stats'
import Effects from '../../effects'
import { ArrowIcon, ArrowLeftIcon, Backdrop, MailIcon, SiteFooter, SiteNav, pad } from '../../ui'

export function generateStaticParams() {
  return profile.projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = profile.projects.find((item) => item.slug === slug)
  if (!project) return {}
  const title = `${project.title} · ${profile.name}`
  return {
    title,
    description: project.summary,
    openGraph: { title, description: project.summary, type: 'article' },
  }
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const monthName = (key) => MONTHS[Number(key.slice(5, 7)) - 1]
const dayLabel = (iso) => `${Number(iso.slice(8, 10))} ${monthName(iso)} ${iso.slice(0, 4)}`

// Each project gets its own accent colour, so the pages do not all look alike.
const tones = {
  'mms-web': '#c6f55f',
  'telecalling-backend': '#2dd4bf',
  mconnect: '#86efac',
  foundationchat: '#60a5fa',
  autoenhance: '#fbbf6a',
  'gate-guard': '#fb923c',
  'asset-management': '#c4b5fd',
}

// The page frame is the same for every project, so the project itself is read
// inside <Suspense>. That keeps navigation between case studies instant.
export default function CaseStudyPage({ params }) {
  return (
    <>
      <Backdrop />
      <SiteNav />
      <Suspense fallback={<main id="top" className="container case" />}>
        <CaseStudy params={params} />
      </Suspense>
      <SiteFooter />
    </>
  )
}

async function CaseStudy({ params }) {
  const { slug } = await params
  const index = profile.projects.findIndex((item) => item.slug === slug)
  if (index === -1) notFound()

  const project = profile.projects[index]
  const next = profile.projects[(index + 1) % profile.projects.length]

  const stats = projectStats[slug]
  const peak = stats ? Math.max(...stats.months.map(([, count]) => count)) : 0
  const prev = profile.projects[(index - 1 + profile.projects.length) % profile.projects.length]

  const facts = [
    { label: 'Type', value: project.type },
    { label: 'Timeline', value: project.period },
    stats && { label: 'My commits', value: String(stats.commits) },
    stats && { label: 'Days I committed', value: String(stats.activeDays) },
  ].filter(Boolean).filter(({ value }) => value)

  // Sections with nothing to say are left out, so nothing on the page is filler.
  const sections = [
    { label: 'Overview', body: project.overview && <p className="case-lead">{project.overview}</p> },
    stats && {
      label: 'Activity',
      body: (
        <div className="activity">
          <div className="bars" role="img"
            aria-label={`Commits per month: ${stats.months.map(([key, count]) => `${monthName(key)} ${count}`).join(', ')}`}>
            {stats.months.map(([key, count]) => (
              <div className={count === peak ? 'bar is-peak' : 'bar'} key={key}>
                <b>{count}</b>
                <i style={{ '--h': peak ? count / peak : 0 }} />
                <span>{monthName(key)}</span>
              </div>
            ))}
          </div>
          <p className="activity-note">
            Commits I wrote each month, {dayLabel(stats.first)} to {dayLabel(stats.last)}. Counted from GitHub, merge commits left out.
          </p>
        </div>
      ),
    },
    project.built.length > 0 && {
      label: 'What I worked on',
      body: <ul className="points">{project.built.map((item) => <li key={item}>{item}</li>)}</ul>,
    },
    project.how.length > 0 && {
      label: 'How it works',
      body: <ul className="points">{project.how.map((item) => <li key={item}>{item}</li>)}</ul>,
    },
    project.challenge && { label: 'The hard part', body: <p className="case-lead">{project.challenge}</p> },
    project.result && { label: 'Result', body: <p className="case-lead">{project.result}</p> },
  ].filter(Boolean).filter(({ body }) => body)

  return (
    <>
      <Effects />
      <main id="top" className="container case" style={{ '--pa': tones[slug] ?? '#c6f55f' }}>
        <Link className="back-link" href="/#projects"><ArrowLeftIcon /> All projects</Link>

        <header className="case-head">
          <span className="section-index">Case study {pad(index + 1)} of {pad(profile.projects.length)}</span>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          <ul className="chips">
            {project.stack.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <dl className="case-facts">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="case-body">
          {sections.map(({ label, body }, number) => (
            <section className="case-row" key={label} data-reveal>
              <h2><span>{pad(number + 1)}</span>{label}</h2>
              <div className="case-content">{body}</div>
            </section>
          ))}
        </div>

        <div className="case-footer" data-reveal>
          <Link className="card case-next" href={`/projects/${prev.slug}`}>
            <span className="label">Previous project</span>
            <strong>{prev.title}</strong>
            <ArrowLeftIcon />
          </Link>
          <Link className="card case-next" href={`/projects/${next.slug}`}>
            <span className="label">Next project</span>
            <strong>{next.title}</strong>
            <ArrowIcon />
          </Link>
          <a className="card case-next" href={`mailto:${profile.email}`}>
            <span className="label">Want to know more?</span>
            <strong>Email me</strong>
            <MailIcon />
          </a>
        </div>
      </main>
    </>
  )
}
