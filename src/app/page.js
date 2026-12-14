import Image from 'next/image'
import Link from 'next/link'
import { profile } from '@/content'
import Effects from './effects'
import Typed from './typed'
import {
  ArrowIcon,
  ArrowUpRightIcon,
  Backdrop,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SiteFooter,
  SiteNav,
  pad,
} from './ui'

const roles = profile.role.split(' | ')
const allSkills = profile.skills.flatMap(({ items }) => items)
const skillAreas = ['lang', 'web', 'backend', 'ai', 'chain', 'tools']
const projectGroups = [
  { id: 'work', label: 'Work projects' },
  { id: 'more', label: 'More projects' },
]

function Section({ id, index, title, children }) {
  return (
    <section id={id} className="container">
      <header className="section-head" data-reveal>
        <span className="section-index">{index}</span>
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Effects />

      <Backdrop />
      <SiteNav />

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <p className="pill">
              <span className="pill-dot" />
              {roles.join(' · ')}
            </p>
            <h1>
              Hi, I&apos;m <span className="gradient-text">{profile.name}</span>.
            </h1>
            <p className="lead">I build <Typed words={profile.typed} /></p>
            <div className="actions">
              <a className="button" href="#projects">See my work <ArrowIcon /></a>
              <a className="button ghost" href="#contact">Contact me</a>
            </div>
            <dl className="stats">
              {profile.stats.map(({ value, label }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-art">
            <div className="portrait">
              <div className="portrait-frame">
                <Image
                  src="/safeer.jpg"
                  alt="Portrait of Mohamed Safeer"
                  width={700}
                  height={875}
                  sizes="(max-width: 900px) 80vw, 420px"
                  priority
                />
              </div>

              <svg className="badge" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id="badge-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
                </defs>
                <g className="badge-text">
                  <text>
                    <textPath href="#badge-circle">FULL STACK • AI • MOBILE • BACKEND •</textPath>
                  </text>
                </g>
                <circle cx="60" cy="60" r="20" className="badge-core" />
                <path d="M53 66 L67 54 M56 54 H67 V65" className="badge-arrow" />
              </svg>

              <div className="chip chip-code" aria-hidden="true">
                <span><i className="tk-key">const</i> <i className="tk-var">role</i> =</span>
                <span className="tk-str">&apos;{roles[0]}&apos;</span>
              </div>
              <div className="chip chip-stack" aria-hidden="true">
                <span className="chip-dot" />
                {profile.coreStack.slice(0, 3).join(' · ')}
              </div>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...allSkills, ...allSkills].map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

        <Section id="about" index="01" title="About">
          <div className="bento">
            <article className="card bento-about" data-reveal>
              <span className="label">Who I am</span>
              <p>{profile.about}</p>
            </article>
            {profile.skills.map(({ group, items }, index) => (
              <article
                className={`card skill-card area-${skillAreas[index]}`}
                key={group}
                data-reveal
                style={{ '--i': (index + 1) % 3 }}
              >
                <h3>{group}</h3>
                <ul className="chips">
                  {items.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" index="02" title="Experience">
          <div className="timeline">
            {profile.experience.map(({ title, points }) => (
              <article className="timeline-item" key={title} data-reveal>
                <div className="card">
                  <h3>{title}</h3>
                  <ul className="points">
                    {points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" index="03" title="Projects">
          {projectGroups.map(({ id, label }) => (
            <div key={id}>
              <h3 className="sub-head" data-reveal>{label}</h3>
              <div className="project-grid">
                {profile.projects.map((project, index) => project.group === id && (
                  <article className="card project" key={project.slug} data-reveal style={{ '--i': index % 2 }}>
                    <span className="project-no">{pad(index + 1)} · {project.type}</span>
                    <h4>
                      <Link className="stretched" href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h4>
                    <p>{project.summary}</p>
                    <ul className="chips">
                      {project.stack.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                    <span className="project-link">Read case study <ArrowIcon /></span>
                  </article>
                ))}
              </div>
            </div>
          ))}

          <h3 className="sub-head" data-reveal>Other work</h3>
          <div className="other-grid">
            {profile.otherWork.map((item, index) => (
              <article className="card other" key={item.title} data-reveal style={{ '--i': index % 2 }}>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <ul className="chips">
                  {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                {item.link && (
                  <a className="project-link" href={item.link} target="_blank" rel="noreferrer">
                    View live site <ArrowUpRightIcon />
                  </a>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" index="04" title="Education">
          <div className="edu-grid">
            <article className="card" data-reveal style={{ '--i': 0 }}>
              <span className="label">Degree</span>
              <h3>{profile.education.degree}</h3>
              <p>{profile.education.school}</p>
              <p className="years">{profile.education.years}</p>
            </article>
            <article className="card" data-reveal style={{ '--i': 1 }}>
              <span className="label">Certifications</span>
              <ul className="points">
                {profile.certifications.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
            <article className="card" data-reveal style={{ '--i': 2 }}>
              <span className="label">Languages</span>
              <ul className="chips">
                {profile.spokenLanguages.map((language) => <li key={language}>{language}</li>)}
              </ul>
            </article>
          </div>
        </Section>

        <section id="contact" className="container">
          <div className="cta" data-reveal>
            <span className="section-index">05 · Contact</span>
            <h2>
              Let&apos;s build something <span className="gradient-text">together</span>.
            </h2>
            <p>Have a project or a role in mind? Send me a message.</p>
            <div className="actions">
              <a className="button" href={`mailto:${profile.email}`}><MailIcon /> {profile.email}</a>
              <a className="button ghost" href={profile.github} target="_blank" rel="noreferrer">
                <GitHubIcon /> GitHub
              </a>
              <a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
