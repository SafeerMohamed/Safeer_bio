import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { profile } from '@/content'
import Effects from '../../effects'
import ProjectArt from './art'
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

  const prev = profile.projects[(index - 1 + profile.projects.length) % profile.projects.length]

  const facts = [
    { label: 'Type', value: project.type },
    { label: 'Timeline', value: project.period },
  ].filter(({ value }) => value)

  // Sections with nothing to say are left out, so nothing on the page is filler.
  const sections = [
    project.overview && { label: 'Overview', body: <p className="case-lead">{project.overview}</p> },
    project.built.length > 0 && {
      label: 'What I worked on',
      body: (
        <ol className="built">
          {project.built.map((item, number) => (
            <li key={item} data-reveal style={{ '--i': number % 2 }}>
              <span>{pad(number + 1)}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      ),
    },
    project.how.length > 0 && {
      label: 'How it works',
      body: (
        <ul className="pillars">
          {project.how.map((item, number) => (
            <li key={item} data-reveal style={{ '--i': number }}><p>{item}</p></li>
          ))}
        </ul>
      ),
    },
    project.challenge && { label: 'The hard part', body: <p className="case-lead">{project.challenge}</p> },
    project.result && { label: 'Result', body: <p className="case-lead">{project.result}</p> },
  ].filter(Boolean)

  return (
    <>
      <Effects />
      <main id="top" className="container case" style={{ '--pa': tones[slug] ?? '#c6f55f' }}>
        <Link className="back-link" href="/#projects"><ArrowLeftIcon /> All projects</Link>

        <header className="case-head">
          <div className="case-title">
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
          </div>
          <figure className="case-art">
            <ProjectArt slug={slug} />
          </figure>
        </header>

        <div className="case-body">
          {sections.map(({ label, body }, number) => (
            <section className="case-block" key={label}>
              <h2 data-reveal><span>{pad(number + 1)}</span>{label}</h2>
              {body}
            </section>
          ))}
        </div>

        <Link className="case-up" href={`/projects/${next.slug}`} style={{ '--na': tones[next.slug] ?? '#c6f55f' }} data-reveal>
          <span className="label">Next project</span>
          <strong>{next.title}</strong>
          <em>{next.type}</em>
          <i aria-hidden="true"><ArrowIcon /></i>
        </Link>

        <div className="case-footer" data-reveal>
          <Link href={`/projects/${prev.slug}`}><ArrowLeftIcon /> Previous: {prev.title}</Link>
          <a href={`mailto:${profile.email}`}><MailIcon /> Want to know more? Email me</a>
        </div>
      </main>
    </>
  )
}
