import { profile } from '@/content'

const year = new Date().getFullYear()

export default function Home() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">{profile.name}</a>
        <nav>
          <a href="#about">About</a>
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
          <ul className="skills">
            {profile.skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {profile.projects.map((project) => (
              <article className="card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.link && <a href={project.link}>View project</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>Find me on <a href={profile.github}>GitHub</a>.</p>
        </section>
      </main>

      <footer>© {year} {profile.name}</footer>
    </>
  )
}
