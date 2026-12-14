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
const [firstName, ...restName] = profile.name.split(' ')
const lastName = restName.join(' ')
const featured = profile.projects[0]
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
        <section className="hero">
          <div className="stage">
            <div className="banner">
              <div className="banner-glow" aria-hidden="true" />
              <div className="banner-ring" aria-hidden="true" />
              <p className="banner-hello"><span className="banner-dot" />Hi, I&apos;m</p>
              <h1 className="banner-title">
                <span className="word word-a">{firstName}</span>
                <span className="word word-b gradient-text">{lastName}</span>
              </h1>

              <div className="banner-person">
                <Image
                  src="/safeer-cutout.png"
                  alt="Portrait of Mohamed Safeer"
                  width={750}
                  height={1620}
                  sizes="(max-width: 900px) 70vw, 36vw"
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

              <a className="scroll-cue" href="#about" aria-label="Scroll to About">
                <span>Scroll</span>
              </a>
            </div>

            <div className="hero-content">
              <aside className="side side-left">
                <p className="label">( Role )</p>
                <p className="banner-role">
                  {roles[0]}
                  <span>&amp; {roles[1]}</span>
                </p>
                <p className="lead">I build <Typed words={profile.typed} /></p>
                <div className="actions">
                  <a className="button" href="#projects">See my work <ArrowIcon /></a>
                  <a className="button ghost" href="#contact">Contact me</a>
                </div>
              </aside>

              <aside className="side side-right">
                <p className="label">( In numbers )</p>
                <dl className="stats">
                  {profile.stats.map(({ value, label }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd data-count>{value}</dd>
                    </div>
                  ))}
                </dl>
                <Link className="banner-card" href={`/projects/${featured.slug}`}>
                  <span className="chip-dot" />
                  <span>
                    <small>Most active project</small>
                    <strong>{featured.title}</strong>
                    <em>{featured.commits} commits</em>
                  </span>
                </Link>
              </aside>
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

        <section className="statement" aria-label="What I do">
          <p className="label statement-label container">( What I do )</p>
          <p className="statement-line" data-scroll style={{ '--dir': 1 }}>Web &amp; mobile apps,</p>
          <p className="statement-line outline" data-scroll style={{ '--dir': -1 }}>AI-powered systems,</p>
          <p className="statement-line grad" data-scroll style={{ '--dir': 1 }}>built to ship.</p>
          <p className="statement-note container">
            From idea to production: Next.js and Node.js on the web, Kotlin and Swift on mobile, and OpenAI and PyTorch behind the AI.
          </p>
        </section>

        <section id="about" className="story" data-story>
          <div className="story-track">
            <div className="story-stage">
              <div className="story-bg" aria-hidden="true">About me &bull; About me &bull; About me</div>
              <div className="container story-inner">
                <div className="story-card">
                  <Image
                    src="/safeer-cutout.png"
                    alt=""
                    width={750}
                    height={1620}
                    sizes="(max-width: 900px) 60vw, 26rem"
                  />
                  <span className="story-tag">{profile.name}<small>{roles[0]}</small></span>
                </div>

                <div className="story-copy">
                  <div className="story-steps" aria-hidden="true">
                    <span>Identity</span>
                    <span>Craft</span>
                    <span>Process</span>
                  </div>

                  <div className="story-panels">
                    <article className="panel">
                      <p className="label">( 01 &middot; Identity )</p>
                      <h2>Who <em>I am</em></h2>
                      <p className="panel-text">{profile.about}</p>
                    </article>

                    <article className="panel">
                      <p className="label">( 02 &middot; Craft )</p>
                      <h2>What <em>I do</em></h2>
                      <p className="panel-text">
                        I build {profile.typed.slice(0, -1).join(', ')} and {profile.typed[profile.typed.length - 1]}.
                      </p>
                      <ul className="chips">
                        {profile.coreStack.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </article>

                    <article className="panel">
                      <p className="label">( 03 &middot; Process )</p>
                      <h2>How <em>I work</em></h2>
                      <ul className="how">
                        {profile.how.map(({ verb, text }) => (
                          <li key={verb}><strong>{verb}</strong><span>{text}</span></li>
                        ))}
                      </ul>
                    </article>
                  </div>

                  <div className="story-bar" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <Section id="skills" index="02" title="Skills">
          <div className="bento">
            {profile.skills.map(({ group, items }, index) => (
              <article
                className={`card skill-card area-${skillAreas[index]}`}
                key={group}
                data-reveal
                data-scroll
                style={{ '--i': (index + 1) % 3, '--depth': [1, 0.7, 1.3, 0.55, 1.1, 0.85][index % 6], '--dx': index % 2 ? '56px' : '-56px' }}
              >
                <h3>{group}</h3>
                <ul className="chips">
                  {items.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" index="03" title="Experience">
          <div className="timeline" data-scroll>
            {profile.experience.map(({ title, points }) => (
              <article className="timeline-item" key={title} data-reveal style={{ '--dx': '-56px' }}>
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

        <Section id="projects" index="04" title="Projects">
          {projectGroups.map(({ id, label }) => (
            <div key={id}>
              <h3 className="sub-head" data-reveal>{label}</h3>
              <div className="project-grid">
                {profile.projects.map((project, index) => project.group === id && (
                  <article className="card project" key={project.slug} data-reveal data-scroll style={{ '--i': index % 2, '--depth': index % 2 ? 0.7 : 1.1, '--dx': index % 2 ? '64px' : '-64px' }}>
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
              <article className="card other" key={item.title} data-reveal data-scroll style={{ '--i': index % 2, '--depth': index % 2 ? 0.7 : 1.1, '--dx': index % 2 ? '64px' : '-64px' }}>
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

        <Section id="education" index="05" title="Education">
          <div className="edu-grid">
            <article className="card" data-reveal data-scroll style={{ '--i': 0, '--depth': 0.8, '--dx': '-56px' }}>
              <span className="label">Degree</span>
              <h3>{profile.education.degree}</h3>
              <p>{profile.education.school}</p>
              <p className="years">{profile.education.years}</p>
            </article>
            <article className="card" data-reveal data-scroll style={{ '--i': 1, '--depth': 1.2, '--dx': '0px' }}>
              <span className="label">Certifications</span>
              <ul className="points">
                {profile.certifications.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
            <article className="card" data-reveal data-scroll style={{ '--i': 2, '--depth': 0.6, '--dx': '56px' }}>
              <span className="label">Languages</span>
              <ul className="chips">
                {profile.spokenLanguages.map((language) => <li key={language}>{language}</li>)}
              </ul>
            </article>
          </div>
        </Section>

        <section id="contact" className="container">
          <div className="cta" data-reveal>
            <span className="section-index">06 · Contact</span>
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
