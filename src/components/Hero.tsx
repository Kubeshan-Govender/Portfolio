import type { MouseEvent } from 'react'
import { asset, copy, fill, highlights, isUnset, person } from '../content'

/** Smooth-scroll to a hash target, respecting reduced-motion, then move focus there. */
export function scrollToHash(event: MouseEvent<HTMLAnchorElement>) {
  const id = event.currentTarget.hash.slice(1)
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
  target.focus({ preventScroll: true })
}

export default function Hero() {
  const t = copy.hero
  return (
    <section id="top" className="container hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <p className="eyebrow">
          {person.role} · {person.city}
        </p>
        <h1 id="hero-title">{person.name}</h1>
        <p className="hero__headline">{person.headline}</p>
        <p className="hero__summary">{person.summary}</p>
        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary btn--lg" onClick={scrollToHash}>
            {t.work}
          </a>
          <a href="#contact" className="btn btn--outline btn--lg" onClick={scrollToHash}>
            {t.contact}
          </a>
        </div>
      </div>
      {!isUnset(person.photo) && (
        <div className="hero__photo">
          <img
            src={asset(person.photo)}
            alt={fill(t.photoAlt, { name: person.name })}
            width="360"
            height="360"
            fetchPriority="high"
          />
        </div>
      )}
      <ul className="highlights" role="list">
        {highlights.map((h) => (
          <li key={h.label}>
            <strong>{h.value}</strong>
            <span>{h.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
