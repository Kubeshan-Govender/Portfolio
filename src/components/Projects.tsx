import { asset, copy, isUnset, projects } from '../content'

export default function Projects() {
  const t = copy.projects
  return (
    <section id="quests" className="container section" aria-labelledby="quests-title">
      <div className="section-title">
        <p className="eyebrow eyebrow--sm">{t.eyebrow}</p>
        <h2 id="quests-title">{t.title}</h2>
      </div>
      <div className="project-grid">
        {projects.map((p) => (
          <article key={p.title} className="card project">
            <div className="project__shot">
              {isUnset(p.image) ? (
                <span aria-hidden="true">{t.noImage}</span>
              ) : (
                <img src={asset(p.image)} alt={`Screenshot of ${p.title}`} loading="lazy" width="640" height="360" />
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
                  <a href={p.demo} className="accent" target="_blank" rel="noopener noreferrer">
                    {t.demo}
                    <span className="sr-only"> for {p.title} (opens in a new tab)</span>
                  </a>
                )}
                {!isUnset(p.repo) && (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer">
                    {t.repo}
                    <span className="sr-only"> for {p.title} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
