import { levels } from '../content'

/** Plain reverse-chronological CV list (leaves out "next" steps). */
export default function ClassicTimeline() {
  const rows = levels.filter((l) => l.status !== 'next').reverse()
  return (
    <ol className="timeline">
      {rows.map((level) => (
        <li key={`${level.title}-${level.sub}`} className="timeline__row">
          <p className="timeline__dates">{level.dates}</p>
          <div className="timeline__body">
            <h3>{level.sub}</h3>
            <p className="timeline__org">{level.title}</p>
            <p className="muted">{level.desc}</p>
            <ul className="tags" role="list" aria-label="Key skills">
              {level.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}
