import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { profile } from '@/content'
import ScrollReveal from '../../scroll-reveal'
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

const List = ({ items }) => (
  <ul className="points">
    {items.map((item) => <li key={item}>{item}</li>)}
  </ul>
)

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

  const meta = [
    { label: 'Type', value: project.type },
    { label: 'Timeline', value: project.period },
    { label: 'My commits', value: project.commits },
  ].filter(({ value }) => value)

  // Sections with nothing to say are left out.
  const sections = [
    { label: 'Overview', body: project.overview && <p>{project.overview}</p> },
    { label: 'What I worked on', body: project.built.length > 0 && <List items={project.built} /> },
    { label: 'How it works', body: project.how.length > 0 && <List items={project.how} /> },
    { label: 'The hard part', body: project.challenge && <p>{project.challenge}</p> },
    { label: 'Result', body: project.result && <p>{project.result}</p> },
  ].filter(({ body }) => body)

  return (
    <>
      <ScrollReveal />
      <main id="top" className="container case">
        <Link className="back-link" href="/#projects"><ArrowLeftIcon /> All projects</Link>

        <header className="case-head">
          <span className="section-index">Case study {pad(index + 1)}</span>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          <ul className="chips">
            {project.stack.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <dl className="case-meta">
            {meta.map(({ label, value }) => (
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
