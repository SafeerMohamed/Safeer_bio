import { profile } from '@/content'

const year = new Date().getFullYear()

export default function Home() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">{profile.name}</a>
        <nav>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">{profile.role}</p>
          <h1>Hi, I&apos;m {profile.name}.</h1>
          <p>{profile.intro}</p>
          <a className="button" href="#projects">See my work</a>
        </section>

        <section id="about">
          <h2>About</h2>
          <p>{profile.about}</p>
          {profile.skills.map(({ group, items }) => (
            <div className="skill-group" key={group}>
              <h3>{group}</h3>
              <ul className="skills">
                {items.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </section>

        <section id="experience">
          <h2>Experience</h2>
          {profile.experience.map(({ title, points }) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <ul className="points">
                {points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {profile.projects.map((project) => (
              <article className="card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="skills">
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                {project.link && <a href={project.link}>View live site</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="education">
          <h2>Education</h2>
          <h3>{profile.education.degree}</h3>
          <p>{profile.education.school}, {profile.education.years}</p>
          <h3 className="subheading">Certifications</h3>
          <ul className="points">
            {profile.certifications.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <h3 className="subheading">Languages</h3>
          <p>{profile.spokenLanguages.join(', ')}</p>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>
            Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a> or find me on{' '}
            <a href={profile.github}>GitHub</a>.
          </p>
        </section>
      </main>

      <footer>© {year} {profile.name}</footer>
    </>
  )
}
