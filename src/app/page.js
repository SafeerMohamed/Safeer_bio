import { profile } from '@/content'
import ScrollReveal from './scroll-reveal'

const year = new Date().getFullYear()
const roles = profile.role.split(' | ')
const initials = profile.name.split(' ').map((word) => word[0]).join('')
const allSkills = profile.skills.flatMap(({ items }) => items)
const pad = (number) => String(number).padStart(2, '0')

const stats = [
  { value: profile.projects.length, label: 'Projects' },
  { value: allSkills.length, label: 'Technologies' },
  { value: profile.skills[0].items.length, label: 'Programming languages' },
]

const Key = ({ children }) => <span className="tk-key">{children}</span>
const Prop = ({ children }) => <span className="tk-prop">{children}</span>
const Str = ({ children }) => <span className="tk-str">{`'${children}'`}</span>

const codeLines = [
  <><Key>const</Key> <span className="tk-var">developer</span> = {'{'}</>,
  <>{'  '}<Prop>name</Prop>: <Str>{profile.name}</Str>,</>,
  <>{'  '}<Prop>roles</Prop>: [</>,
  ...roles.map((role) => <>{'    '}<Str>{role}</Str>,</>),
  <>{'  '}],</>,
  <>{'  '}<Prop>stack</Prop>: [</>,
  ...profile.coreStack.map((item) => <>{'    '}<Str>{item}</Str>,</>),
  <>{'  '}],</>,
  <>{'}'}</>,
]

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

const ArrowIcon = () => (
  <svg {...iconProps}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
const ArrowUpRightIcon = () => (
  <svg {...iconProps}><path d="M7 17 17 7M8 7h9v9" /></svg>
)
const MailIcon = () => (
  <svg {...iconProps}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
)
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
)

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
      <ScrollReveal />

      <div className="backdrop" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
      </div>

      <header className="nav">
        <a href="#top" className="brand">
          <span className="monogram">{initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-cta">Contact</a>
        </nav>
      </header>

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
            <p className="lead">{profile.intro}</p>
            <div className="actions">
              <a className="button" href="#projects">See my work <ArrowIcon /></a>
              <a className="button ghost" href="#contact">Contact me</a>
            </div>
            <dl className="stats">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="window">
              <div className="window-bar">
                <i /><i /><i />
                <span>developer.js</span>
              </div>
              <pre className="code">
                <code>
                  {codeLines.map((line, index) => (
                    <span className="line" key={index}>{line}</span>
                  ))}
                </code>
              </pre>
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
          <p className="about-text" data-reveal>{profile.about}</p>
          <div className="skill-grid">
            {profile.skills.map(({ group, items }, index) => (
              <article className="card skill-card" key={group} data-reveal style={{ '--i': index % 3 }}>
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
          <div className="project-grid">
            {profile.projects.map((project, index) => (
              <article className="card project" key={project.title} data-reveal style={{ '--i': index % 2 }}>
                <span className="project-no">{pad(index + 1)}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="chips">
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                {project.link && (
                  <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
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
            </div>
          </div>
        </section>
      </main>

      <footer className="container">
        <span>© {year} {profile.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}
