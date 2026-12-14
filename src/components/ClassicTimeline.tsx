import { copy, levels } from '../content'

export default function ClassicTimeline() {
  const rows = levels.filter((l) => l.status !== 'next').reverse()
  return (
    <section id="map" className="container section section--classic" tabIndex={-1} aria-labelledby="map-title">
      <h2 id="map-title">{copy.journey.title}</h2>
      <ol className="timeline">
        {rows.map((level) => (
          <li key={`${level.title}-${level.sub}`} className="timeline__row">
            <p className="timeline__dates">{level.dates}</p>
            <div className="timeline__body">
              <h3>
                {level.sub} <span className="dim">· {level.title}</span>
              </h3>
              <p className="muted">{level.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
