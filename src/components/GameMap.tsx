import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { copy, fill, levels } from '../content'

const NODE_LOW = 280
const NODE_HIGH = 130
const EDGE = 90
const MIN_WIDTH = 1100
const MIN_STEP = 184
const HEIGHT = 400

/** Zig-zag node centres for any number of levels; the board widens past six. */
function layout(count: number) {
  const step = count <= 1 ? 0 : Math.max(MIN_STEP, (MIN_WIDTH - EDGE * 2) / (count - 1))
  const width = Math.max(MIN_WIDTH, EDGE * 2 + step * (count - 1))
  const points = Array.from({ length: count }, (_, i) => ({
    x: Math.round(EDGE + i * step),
    y: i % 2 === 0 ? NODE_LOW : NODE_HIGH,
  }))
  return { width, points }
}

const BADGE = { done: '✓', next: '?' } as const

export default function GameMap() {
  const t = copy.journey
  const total = levels.length
  const initial = Math.max(0, levels.findIndex((l) => l.status === 'current'))
  const [sel, setSel] = useState(initial)
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([])
  const { width, points } = useMemo(() => layout(total), [total])
  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ')
  const current = levels[sel]
  const scrollRef = useRef<HTMLDivElement>(null)

  // Keep the selected node in view inside the sideways-scrolling board.
  useEffect(() => {
    const box = scrollRef.current
    if (!box || box.scrollWidth <= box.clientWidth) return
    box.scrollTo({ left: Math.max(0, points[sel].x - box.clientWidth / 2) })
  }, [sel, points])

  const go = (index: number, focusNode = false) => {
    const next = Math.max(0, Math.min(total - 1, index))
    setSel(next)
    if (focusNode) nodeRefs.current[next]?.focus({ preventScroll: true })
  }

  // Arrow keys only while focus is inside the map or quest card.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    const target = event.target as HTMLElement
    if (target.matches('input, textarea')) return
    event.preventDefault()
    const onNode = target.classList.contains('node')
    go(sel + (event.key === 'ArrowRight' ? 1 : -1), onNode)
  }

  return (
    <section id="map" className="container section section--map" tabIndex={-1} aria-labelledby="map-title">
      <div className="map-head">
        <div className="section-title">
          <p className="eyebrow eyebrow--sm">{t.eyebrow}</p>
          <h2 id="map-title">{t.title}</h2>
          <p className="muted">{t.help}</p>
        </div>
        <div className="progress">
          <span>{fill(t.progress, { n: sel + 1, total })}</span>
          <div className="progress__track" aria-hidden="true">
            <div className="progress__fill" style={{ width: `${Math.round(((sel + 1) / total) * 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="map-keys" onKeyDown={onKeyDown}>
        <div className="board-scroll" ref={scrollRef}>
          <div className="board" style={{ width, height: HEIGHT }}>
            <svg aria-hidden="true" width={width} height={HEIGHT} className="board__path">
              <polyline points={polyline} fill="none" stroke="#3A3F78" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points={polyline} fill="none" stroke="#5C62A8" strokeWidth="3" strokeDasharray="10 12" />
            </svg>
            <ol className="board__levels">
              {levels.map((level, i) => {
                const selected = i === sel
                return (
                  <li key={i} className="level" style={{ left: points[i].x - 80, top: points[i].y - 36 }}>
                    <button
                      type="button"
                      ref={(el) => {
                        nodeRefs.current[i] = el
                      }}
                      className={`node node--${level.status}${selected ? ' is-selected' : ''}`}
                      aria-label={`Level ${i + 1}: ${level.kind}, ${level.title}`}
                      aria-current={selected ? 'step' : undefined}
                      onClick={() => setSel(i)}
                    >
                      <span aria-hidden="true">{level.status === 'current' ? i + 1 : BADGE[level.status]}</span>
                    </button>
                    <span className="level__label" aria-hidden="true">
                      {level.kind}
                    </span>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>

        <article className="quest" aria-live="polite">
          <div className="quest__main">
            <p className="eyebrow eyebrow--sm">
              {t.level} {sel + 1} · {current.kind.toUpperCase()} · {t.status[current.status]}
            </p>
            <h3 className="quest__title">{current.title}</h3>
            <p className="quest__role">
              {current.sub} <span className="dim">· {current.dates}</span>
            </p>
            <p className="quest__desc">{current.desc}</p>
          </div>
          <div className="quest__side">
            <p className="eyebrow eyebrow--sm eyebrow--dim">{t.skillsUnlocked}</p>
            <ul className="chips" role="list">
              {current.skills.map((s) => (
                <li key={s} className="chip chip--surface">
                  {s}
                </li>
              ))}
            </ul>
            <div className="quest__nav">
              <button type="button" className="btn btn--secondary" onClick={() => go(sel - 1)} disabled={sel === 0}>
                {t.prev}
              </button>
              <button type="button" className="btn btn--gold btn--flat" onClick={() => go(sel + 1)} disabled={sel === total - 1}>
                {t.next}
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
