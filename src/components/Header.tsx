import { asset, copy, person } from '../content'
import type { ViewMode } from '../hooks/useViewMode'

interface Props {
  view: ViewMode
  onViewChange: (view: ViewMode) => void
}

export default function Header({ view, onViewChange }: Props) {
  const t = copy.nav
  return (
    <header className="hud">
      <nav aria-label="Main" className="container hud__nav">
        <a href="#top" className="hud__brand">
          <span className="hud__badge" aria-hidden="true">
            P1
          </span>
          <span className="hud__name">{person.name}</span>
        </a>
        <div className="hud__links">
          <a href="#map">{t.journey}</a>
          <a href="#quests">{t.projects}</a>
          <a href="#skills">{t.skills}</a>
          <div role="group" aria-label={t.viewGroup} className="segmented">
            <button type="button" aria-pressed={view === 'game'} onClick={() => onViewChange('game')}>
              {t.gameView}
            </button>
            <button type="button" aria-pressed={view === 'classic'} onClick={() => onViewChange('classic')}>
              {t.classicView}
            </button>
          </div>
          <a href={asset(person.cvPdf)} download className="btn btn--gold btn--sm">
            {t.downloadCv}
          </a>
        </div>
      </nav>
    </header>
  )
}
