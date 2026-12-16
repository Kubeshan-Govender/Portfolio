import { asset, copy, isUnset, projects } from '../content'

const initialsOf = (title: string) =>
  title
    .split(/[\s:]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

export default function Projects() {
  const t = copy.projects
  return (
    <section id="projects" className="section" tabIndex={-1} aria-labelledby="projects-title">
      <div className="container section__inner">
        <div className="section-title">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="projects-title">{t.title}</h2>
        </div>
        <div className="project-grid">
          {projects.map((p) => (
            <article key={p.title} className="card project">
              <div className="project__shot">
                {isUnset(p.image) ? (
                  <span className="project__initials" aria-hidden="true">
                    {initialsOf(p.title)}
                  </span>
                ) : (
                  <img src={asset(p.image)} alt={`Screenshot of ${p.title}`} loading="lazy" width="640" height="270" />
                )}
              </div>
              <div className="project__body">
                <h3>{p.title}</h3>
                <p className="muted project__desc">{p.desc}</p>
                <ul className="tags" role="list" aria-label="Technologies">
                  {p.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="project__links">
                  {!isUnset(p.demo) && (
                    <a href={p.demo} className="link-accent" target="_blank" rel="noopener noreferrer">
                      {t.demo} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> for {p.title} (opens in a new tab)</span>
                    </a>
                  )}
                  {!isUnset(p.repo) && (
                    <a href={p.repo} target="_blank" rel="noopener noreferrer">
                      {t.repo} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> for {p.title} (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
