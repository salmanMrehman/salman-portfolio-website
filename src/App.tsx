import { useEffect } from 'react'
import {
  personal,
  summary,
  skillGroups,
  experience,
  projects,
  education,
  honors,
  formatRange,
} from './data'
import profilePhoto from './assets/profile.png'
import {
  IconAward,
  IconBraces,
  IconBriefcase,
  IconBuilding,
  IconClipboardCheck,
  IconCode2,
  IconExternalLink,
  IconFolderGit,
  IconGlobe,
  IconGraduationCap,
  IconLayers,
  IconLinkedIn,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSend,
  IconServer,
  IconSparkles,
  IconUser,
} from './icons'
import { useScrollReveal } from './useScrollReveal'

function SkillBlockIcon({ label }: { label: string }) {
  const c = 'skill-block__icon'
  switch (label) {
    case 'Languages':
      return <IconBraces className={c} />
    case 'Front-end':
      return <IconLayers className={c} />
    case 'Back-end & APIs':
      return <IconServer className={c} />
    case 'Quality & delivery':
      return <IconClipboardCheck className={c} />
    default:
      return <IconLayers className={c} />
  }
}

function App() {
  useScrollReveal()

  useEffect(() => {
    document.documentElement.classList.add('is-loaded')
    return () => document.documentElement.classList.remove('is-loaded')
  }, [])

  return (
    <>
      <div className="ambient" aria-hidden="true">
        <div className="ambient__orb ambient__orb--a" />
        <div className="ambient__orb ambient__orb--b" />
        <div className="ambient__orb ambient__orb--c" />
        <div className="ambient__grid" />
      </div>
      <a href="#main" className="skip">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-text">{personal.name}</span>
          </div>
          <nav className="nav" aria-label="Primary">
            <a href="#summary" className="nav-link">
              <IconSparkles className="nav-link__icon" />
              Summary
            </a>
            <a href="#skills" className="nav-link">
              <IconLayers className="nav-link__icon" />
              Skills
            </a>
            <a href="#experience" className="nav-link">
              <IconBriefcase className="nav-link__icon" />
              Experience
            </a>
            <a href="#projects" className="nav-link">
              <IconFolderGit className="nav-link__icon" />
              Projects
            </a>
            <a href="#education" className="nav-link">
              <IconGraduationCap className="nav-link__icon" />
              Education
            </a>
            <a className="nav-cta" href={`mailto:${personal.email}`}>
              <IconMail width={16} height={16} strokeWidth={2.25} className="nav-link__icon" />
              Email
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero hero--enter" aria-labelledby="hero-heading">
          <div className="wrap hero-grid">
            <figure className="hero-photo-wrap">
              <img
                src={profilePhoto}
                alt={`${personal.name}, professional headshot`}
                className="hero-photo"
                width={560}
                height={700}
                decoding="async"
                fetchPriority="high"
              />
            </figure>
            <div className="hero-right">
              <div className="hero-copy">
                <p className="eyebrow">
                  <IconUser className="eyebrow__icon" />
                  Software engineer
                  <span className="eyebrow__sep" aria-hidden="true">
                    ·
                  </span>
                  <IconMapPin className="eyebrow__icon" />
                  Islamabad, PK
                </p>
                <h1 id="hero-heading">{personal.name}</h1>
                <p className="hero-tagline">{personal.tagline}</p>
                <ul className="contact-row" aria-label="Contact">
                  <li>
                    <IconMail className="contact-row__icon" />
                    <a href={`mailto:${personal.email}`}>{personal.email}</a>
                  </li>
                  <li>
                    <IconPhone className="contact-row__icon" />
                    <a href={`tel:${personal.phone.replace(/\s/g, '')}`}>{personal.phone}</a>
                  </li>
                  <li>
                    <IconLinkedIn className="contact-row__icon" />
                    <a href={personal.linkedIn} target="_blank" rel="noreferrer">
                      LinkedIn profile
                    </a>
                  </li>
                </ul>
              </div>
              <aside className="hero-card" aria-label="Role focus">
                <h2 className="hero-card-title">
                  <IconCode2 className="hero-card-title__icon" />
                  What I build
                </h2>
                <p className="hero-card-body">
                  Production UIs in <strong>React</strong> and <strong>TypeScript</strong>, stateful apps with{' '}
                  <strong>Redux</strong>, SSR with <strong>Next.js</strong>, and pragmatic <strong>Node.js</strong>{' '}
                  services alongside APIs, maps, and ERP integrations.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section id="summary" className="section" aria-labelledby="summary-heading" data-reveal>
          <div className="wrap">
            <h2 id="summary-heading" className="section-title">
              <IconSparkles className="section-title__icon" />
              <span className="section-title__label">Professional summary</span>
            </h2>
            <p className="lede">{summary}</p>
          </div>
        </section>

        <section id="skills" className="section section-alt" aria-labelledby="skills-heading">
          <div className="wrap">
            <h2 id="skills-heading" className="section-title" data-reveal>
              <IconLayers className="section-title__icon" />
              <span className="section-title__label">Technical skills</span>
            </h2>
            <p className="section-intro" data-reveal>
              Keywords aligned with typical ATS role filters: JavaScript, TypeScript, React, Redux, Next.js, Node.js,
              Vue.js, Laravel, SASS, HTML, CSS, Jest, Git, REST APIs, responsive design, performance optimization.
            </p>
            <div className="skill-grid">
              {skillGroups.map((g) => (
                <div key={g.label} className="skill-block" data-reveal>
                  <div className="skill-block__head">
                    <SkillBlockIcon label={g.label} />
                    <h3 className="skill-block-title">{g.label}</h3>
                  </div>
                  <ul className="skill-tags">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section" aria-labelledby="experience-heading">
          <div className="wrap">
            <h2 id="experience-heading" className="section-title" data-reveal>
              <IconBriefcase className="section-title__icon" />
              <span className="section-title__label">Work experience</span>
            </h2>
            <ol className="timeline">
              {experience.map((job) => (
                <li key={job.company + job.start} className="timeline-item" data-reveal>
                  <article>
                    <header className="timeline-head">
                      <h3 className="timeline-role">
                        <IconBuilding className="timeline-role__icon" />
                        <span>
                          {job.role} — {job.company}
                        </span>
                      </h3>
                      <p className="timeline-meta">
                        {job.location} · {formatRange(job.start, job.end)}
                      </p>
                    </header>
                    <ul className="bullet-list">
                      {job.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projects" className="section section-alt" aria-labelledby="projects-heading">
          <div className="wrap">
            <h2 id="projects-heading" className="section-title" data-reveal>
              <IconFolderGit className="section-title__icon" />
              <span className="section-title__label">Selected projects</span>
            </h2>
            <p className="section-intro" data-reveal>
              Public sites and product pages — including{' '}
              <a href="https://elixir.com/product/elixir-cloud">Elixir Cloud</a> at Elixir. Screenshots are captured
              from live URLs for quick visual context.
            </p>
            <div className="project-grid">
              {projects.map((p) => (
                <article key={p.url} className="project-card" data-reveal>
                  <a
                    href={p.url}
                    className="project-shot-link"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${p.name} live site in a new tab`}
                  >
                    <figure className="project-shot">
                      <img src={p.image} alt={p.imageAlt} width={1200} height={750} loading="lazy" />
                      <figcaption className="visually-hidden">{p.name} website preview</figcaption>
                    </figure>
                  </a>
                  <div className="project-body">
                    <h3 className="project-title">{p.name}</h3>
                    <p className="project-company">{p.company}</p>
                    <p className="project-desc">{p.description}</p>
                    <p className="project-tech">
                      <span className="sr-only">Technologies: </span>
                      {p.tech.join(' · ')}
                    </p>
                    <a className="project-link" href={p.url} target="_blank" rel="noreferrer">
                      Visit {new URL(p.url).hostname.replace(/^www\./, '')}
                      <IconExternalLink className="project-link__icon" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section" aria-labelledby="education-heading" data-reveal>
          <div className="wrap">
            <h2 id="education-heading" className="section-title">
              <IconGraduationCap className="section-title__icon" />
              <span className="section-title__label">Education</span>
            </h2>
            <article className="edu-card">
              <h3 className="edu-degree">
                <IconGraduationCap className="edu-degree__icon" aria-hidden />
                {education.degree}
              </h3>
              <p className="edu-school">
                {education.school} · {formatRange(education.start, education.end)}
              </p>
              <p className="edu-focus">
                <span className="edu-focus-label">Principal subjects: </span>
                {education.focus.join(', ')}.
              </p>
            </article>

            <h3 className="subsection-title" id="honors-heading">
              <IconAward className="subsection-title__icon" />
              Honors and awards
            </h3>
            <ul className="honors-list" aria-labelledby="honors-heading">
              {honors.map((h) => (
                <li key={h}>
                  <IconAward className="honors-list__icon" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="languages">
              <IconGlobe className="languages__icon" aria-hidden />
              <span>
                <strong>Languages:</strong> English (conversational).
              </span>
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer" data-reveal>
        <div className="wrap footer-inner">
          <p>
            © {new Date().getFullYear()} {personal.name}. Open to remote-friendly roles in front-end and full-stack
            product teams.
          </p>
          <a href={`mailto:${personal.email}`}>
            <IconSend className="footer-inner__icon" />
            Hire via email
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
