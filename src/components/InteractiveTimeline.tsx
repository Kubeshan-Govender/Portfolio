import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { copy, fill, levels } from '../content'

const NODE_LOW = 210
const NODE_HIGH = 100
const EDGE = 80
const MIN_WIDTH = 1080
const MIN_STEP = 125
const HEIGHT = 300

/** Zig-zag node centres for any number of levels; the board widens when needed. */
function layout(count: number) {
  const step = count <= 1 ? 0 : Math.max(MIN_STEP, (MIN_WIDTH - EDGE * 2) / (count - 1))
  const width = Math.max(MIN_WIDTH, EDGE * 2 + step * (count - 1))
  const points = Array.from({ length: count }, (_, i) => ({
    x: Math.round(EDGE + i * step),
    y: i % 2 === 0 ? NODE_LOW : NODE_HIGH,
  }))
  return { width, points }
}

const BADGE = { done: '✓', next: '→' } as const

/** Interactive timeline: a path of steps plus a details card for the selected one. */
export default function InteractiveTimeline() {
  const t = copy.journey
  const total = levels.length
  const initial = Math.max(0, levels.findIndex((l) => l.status === 'current'))
  const [sel, setSel] = useState(initial)
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)
  const { width, points } = useMemo(() => layout(total), [total])
  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ')
  const current = levels[sel]

  // Keep the selected step in view inside the sideways-scrolling board.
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

  // Arrow keys only while focus is inside the timeline or details card.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    const target = event.target as HTMLElement
    event.preventDefault()
    go(sel + (event.key === 'ArrowRight' ? 1 : -1), target.classList.contains('node'))
  }

  return (
    <div className="map-keys" onKeyDown={onKeyDown}>
      <div className="map-meta">
        <p className="muted">{t.help}</p>
        <div className="progress">
          <span>{fill(t.progress, { n: sel + 1, total })}</span>
          <div className="progress__track" aria-hidden="true">
            <div className="progress__fill" style={{ width: `${Math.round(((sel + 1) / total) * 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="board-scroll" ref={scrollRef}>
        <div className="board" style={{ width, height: HEIGHT }}>
          <svg aria-hidden="true" width={width} height={HEIGHT} className="board__path">
            <polyline points={polyline} fill="none" stroke="#2B2F5A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points={polyline} fill="none" stroke="#4A4F86" strokeWidth="2" strokeDasharray="6 8" />
          </svg>
          <ol className="board__levels">
            {levels.map((level, i) => {
              const selected = i === sel
              return (
                <li key={i} className="level" style={{ left: points[i].x - 75, top: points[i].y - 28 }}>
                  <button
                    type="button"
                    ref={(el) => {
                      nodeRefs.current[i] = el
                    }}
                    className={`node node--${level.status}${selected ? ' is-selected' : ''}`}
                    aria-label={`${level.kind}: ${level.sub}, ${level.title} (${level.dates})`}
                    aria-current={selected ? 'step' : undefined}
                    onClick={() => setSel(i)}
                  >
                    <span aria-hidden="true">{level.status === 'current' ? i + 1 : BADGE[level.status]}</span>
                  </button>
                  <span className="level__label" aria-hidden="true">
                    <strong>{level.kind}</strong>
                    <span>{level.dates}</span>
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      <article className="detail" aria-live="polite">
        <div className="detail__main">
          <p className="detail__meta">
            <span className={`status status--${current.status}`}>{t.status[current.status]}</span>
            <span>{current.kind}</span>
            <span aria-hidden="true">·</span>
            <span>{current.dates}</span>
          </p>
          <h3 className="detail__title">{current.sub}</h3>
          <p className="detail__org">{current.title}</p>
          <p className="detail__desc">{current.desc}</p>
        </div>
        <div className="detail__side">
          <p className="label">{t.keySkills}</p>
          <ul className="chips" role="list">
            {current.skills.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
          <div className="detail__nav">
            <button type="button" className="btn btn--outline" onClick={() => go(sel - 1)} disabled={sel === 0}>
              ← {t.prev}
            </button>
            <button type="button" className="btn btn--outline" onClick={() => go(sel + 1)} disabled={sel === total - 1}>
              {t.next} →
            </button>
          </div>
        </div>
      </article>
    </div>
  )
}
