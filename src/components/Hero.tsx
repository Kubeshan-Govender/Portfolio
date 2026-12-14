import type { MouseEvent } from 'react'
import { copy, fill, person } from '../content'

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
    <section id="top" className="container hero">
      <p className="eyebrow">{t.eyebrow}</p>
      <h1>{fill(t.title, { name: person.name })}</h1>
      <p className="hero__intro">
        {fill(t.intro, { specialty: person.specialty, city: person.city, targetRole: person.targetRole })}
      </p>
      <div className="hero__actions">
        <a href="#map" className="btn btn--gold btn--lg btn--pixel" onClick={scrollToHash}>
          {t.start}
        </a>
        <a href="#contact" className="btn btn--outline btn--lg" onClick={scrollToHash}>
          {t.contact}
        </a>
      </div>
    </section>
  )
}
