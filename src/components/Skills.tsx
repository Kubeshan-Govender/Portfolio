import { copy, skills } from '../content'

export default function Skills() {
  const t = copy.skills
  return (
    <section id="skills" className="container section" aria-labelledby="skills-title">
      <div className="section-title">
        <p className="eyebrow eyebrow--sm">{t.eyebrow}</p>
        <h2 id="skills-title">{t.title}</h2>
      </div>
      <div className="skill-grid">
        {skills.map((g) => (
          <div key={g.group} className="card skill-card">
            <h3>{g.group}</h3>
            <ul className="chips" role="list">
              {g.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
