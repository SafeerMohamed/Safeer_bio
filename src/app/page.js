import Image from 'next/image'
import Link from 'next/link'
import { profile } from '@/content'
import Effects from './effects'
import Typed from './typed'
import Scene from './scene'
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
const [expStat] = profile.stats
const expYears = expStat.value.split(' ')[0]
// The pinned About scene starts with an "about me" card, then one card per project.
const stageItems = [
  { key: 'about', title: profile.name, type: roles[0], label: "HELLO, I'M" },
  ...profile.projects.map((project) => ({ key: project.slug, title: project.title, type: project.type, label: 'NOW SHIPPING', project })),
]
// Skills used at work, with the projects they were used in (taken from the project data).
const expSkills = ['Next.js', 'Node.js', 'PostgreSQL', 'Python', 'Go', 'Kotlin', 'Swift', 'Docker', 'OpenAI API'].map((skill) => {
  const used = profile.projects.filter((project) => project.stack.includes(skill)).map((project) => project.title)
  const note = used.length
    ? `${used.slice(0, 2).join(', ')}${used.length > 2 ? ` +${used.length - 2} more` : ''}`
    : 'Integrated into real applications'
  return { skill, note }
})
const allSkills = profile.skills.flatMap(({ items }) => items)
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

// A big line of text between sections, written in my own words.
const Quote = ({ quote }) => (
  <section className="quote" aria-label={quote.label}>
    <p className="label quote-label container">( {quote.label} )</p>
    <blockquote>
      {quote.lines.map(({ text, tone }, number) => (
        <p key={text} className={`quote-line tone-${tone}`} data-reveal style={{ '--i': number }}>{text}</p>
      ))}
    </blockquote>
  </section>
)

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
                <p className="exp-pill"><span className="chip-dot" /> {expYears} years of experience</p>
                <p className="lead">I build <Typed words={profile.typed} /></p>
                <div className="actions">
                  <a className="button" href="#projects">See my work <ArrowIcon /></a>
                  <a className="button ghost" href="#contact">Contact me</a>
                </div>
              </aside>

              <aside className="side side-right">
                <ul className="hero-cards">
                  {profile.stats.map(({ value, label }) => (
                    <li className="hero-card" key={label}>
                      <strong>{value}</strong>
                      <span>{label}</span>
                    </li>
                  ))}
                  <li className="hero-card">
                    <Link href={`/projects/${featured.slug}`}>
                      <span><i className="chip-dot" /> Most active project</span>
                      <strong>{featured.title}</strong>
                      <em>{featured.commits} commits</em>
                    </Link>
                  </li>
                  <li className="hero-card">
                    <span>Core stack</span>
                    <em>{profile.coreStack.join(' · ')}</em>
                  </li>
                </ul>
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

        <section id="about" className="story" data-story data-step="0">
          <div className="container about-intro">
            <div data-reveal>
              <p className="label">( 01 &middot; About )</p>
              <h2 className="intro-title">Who <em>I am</em></h2>
              <p className="panel-text">{profile.about}</p>
            </div>
            <ul className="how" data-reveal style={{ '--i': 1 }}>
              {profile.how.map(({ verb, text }) => (
                <li key={verb}><strong>{verb}</strong><span>{text}</span></li>
              ))}
            </ul>
          </div>

          <div className="story-track">
            <div className="story-stage">
              <div className="story-bg" aria-hidden="true">Built &bull; Shipped &bull; Running</div>

              <div className="story-wide story-head">
                <div>
                  <p className="label">( About &amp; work )</p>
                  <h3>What I have <em>shipped</em></h3>
                </div>
                <span className="story-count" style={{ '--total': stageItems.length }} aria-hidden="true" />
              </div>

              <div className="story-wide story-inner" style={{ '--rows': Math.ceil(stageItems.length / 2) }}>
                <div className="scene">
                  <Scene works={stageItems.map(({ title, type, label }) => ({ title, type, label }))} />
                </div>
                <div className="story-deck">
                  {stageItems.map((item, k) => (
                    item.project ? (
                      <Link key={item.key} href={`/projects/${item.key}`} className="work" data-k={k}>
                        <span className="work-type">{pad(k)} &middot; {item.type}</span>
                        <strong>{item.title}</strong>
                        <span className="work-sum">{item.project.summary}</span>
                      </Link>
                    ) : (
                      <div key={item.key} className="work work-about" data-k={k}>
                        <span className="work-type">Hello &middot; {item.type}</span>
                        <strong>{item.title}</strong>
                        <span className="work-sum">{expYears} years building web, mobile and AI products. Scroll to see what I have shipped.</span>
                      </div>
                    )
                  ))}
                </div>
              </div>

              <div className="story-wide"><div className="story-bar" aria-hidden="true" /></div>
            </div>
          </div>
        </section>

        <Quote quote={profile.quotes[0]} />

        <Section id="skills" index="02" title="Skills">
          {/* A 3D drum: scrolling turns it, so each group of skills comes to the front in turn. */}
          <div className="pin" data-pin="drum">
            <div className="pin-track">
              <div className="pin-stage">
                <div className="pin-top">
                  <p className="label">( What I work with )</p>
                  <span className="pin-count" style={{ '--total': profile.skills.length }} aria-hidden="true" />
                </div>
                <div className="drum-scene">
                  <div
                    className="drum-ring"
                    style={{
                      '--step': `${360 / profile.skills.length}deg`,
                      '--span': `${(360 / profile.skills.length) * (profile.skills.length - 1)}deg`,
                    }}
                  >
                    {profile.skills.map(({ group, items }, k) => (
                      <article className="drum-card" key={group} data-item style={{ '--k': k }}>
                        <span className="drum-no">{pad(k + 1)}</span>
                        <h3>{group}</h3>
                        <ul className="chips">
                          {items.map((skill) => <li key={skill}>{skill}</li>)}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>
                <div className="pin-bar" aria-hidden="true" />
              </div>
            </div>
          </div>
        </Section>

        <Section id="experience" index="03" title="Experience">
          <div className="timeline" data-scroll>
            {profile.experience.map(({ title, points }) => (
              <article className="timeline-item" key={title} data-reveal>
                <div className="card">
                  <div className="exp-head">
                    <span className="exp-years">{expYears}<small>years</small></span>
                    <div>
                      <h3>{title}</h3>
                      <p>Hands-on experience building, deploying and adding AI to real products.</p>
                    </div>
                  </div>
                  <ul className="points">
                    {points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <p className="label exp-label">( Skills I use at work )</p>
                  <ul className="exp-skills">
                    {expSkills.map(({ skill, note }) => (
                      <li key={skill}>
                        <strong>{skill}</strong>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Quote quote={profile.quotes[1]} />

        <Section id="projects" index="04" title="Projects">
          {/* A pinned gallery: scrolling slides the project cards sideways. */}
          <div className="pin" data-pin="rail">
            <div className="pin-track">
              <div className="pin-stage">
                <div className="pin-top">
                  <p className="label">( Keep scrolling )</p>
                  <span className="pin-count" style={{ '--total': profile.projects.length }} aria-hidden="true" />
                </div>
                <div className="rail-view">
                  <div className="rail">
                    {profile.projects.map((project, index) => (
                      <article className="rail-card" key={project.slug} data-item>
                        <div className="rail-meta">
                          <span className="project-no">{pad(index + 1)} · {project.type}</span>
                          <span className="rail-tag">{projectGroups.find((group) => group.id === project.group)?.label}</span>
                        </div>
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
                <div className="pin-bar" aria-hidden="true" />
              </div>
            </div>
          </div>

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

        <Section id="education" index="05" title="Education">
          {/* Cards stack up like a deck: each one slides over the last, which shrinks and dims. */}
          <div className="edu-stack">
            <article className="edu-card" data-stack style={{ '--n': 0 }}>
              <div className="edu-side">
                <span className="edu-no">01</span>
                <span className="label">Degree</span>
              </div>
              <div>
                <h3>{profile.education.degree}</h3>
                <p>{profile.education.school}</p>
                <p className="years">{profile.education.years}</p>
              </div>
            </article>
            <article className="edu-card" data-stack style={{ '--n': 1 }}>
              <div className="edu-side">
                <span className="edu-no">02</span>
                <span className="label">Certifications</span>
              </div>
              <ul className="points">
                {profile.certifications.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
            <article className="edu-card" data-stack style={{ '--n': 2 }}>
              <div className="edu-side">
                <span className="edu-no">03</span>
                <span className="label">Languages</span>
              </div>
              <ul className="chips">
                {profile.spokenLanguages.map((language) => <li key={language}>{language}</li>)}
              </ul>
            </article>
          </div>
        </Section>

        <Quote quote={profile.quotes[2]} />

        <section id="contact" className="container">
          <div className="cta" data-reveal data-scroll>
            <div className="cta-bg" aria-hidden="true">Let&apos;s talk &bull; Let&apos;s talk &bull; Let&apos;s talk &bull;</div>
            <span className="section-index">06 · Contact</span>
            <h2 className="cta-title">
              {["Let's", 'build', 'something'].map((word, i) => (
                <span key={word}><span className="rise" style={{ '--w': i }}><span>{word}</span></span>{' '}</span>
              ))}
              <span className="rise" style={{ '--w': 3 }}><span className="gradient-text">together.</span></span>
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
