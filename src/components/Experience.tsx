import { copy } from '../content'
import type { ViewMode } from '../hooks/useViewMode'
import InteractiveTimeline from './InteractiveTimeline'
import ClassicTimeline from './ClassicTimeline'

interface Props {
  view: ViewMode
  onViewChange: (view: ViewMode) => void
}

export default function Experience({ view, onViewChange }: Props) {
  const t = copy.journey
  const n = copy.nav
  return (
    <section id="experience" className="section section--alt" tabIndex={-1} aria-labelledby="experience-title">
      <div className="container section__inner">
        <div className="section-head section-head--split">
          <div className="section-title">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="experience-title">{t.title}</h2>
          </div>
          <div role="group" aria-label={n.viewGroup} className="segmented">
            <button type="button" aria-pressed={view === 'interactive'} onClick={() => onViewChange('interactive')}>
              {n.interactive}
            </button>
            <button type="button" aria-pressed={view === 'classic'} onClick={() => onViewChange('classic')}>
              {n.cv}
            </button>
          </div>
        </div>
        {view === 'interactive' ? <InteractiveTimeline /> : <ClassicTimeline />}
      </div>
    </section>
  )
}
