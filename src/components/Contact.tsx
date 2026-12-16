import { useState, type FormEvent } from 'react'
import { copy, fill, isUnset, person } from '../content'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined

export default function Contact() {
  const t = copy.contact
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')

    if (!ENDPOINT) {
      // No form service configured: open the visitor's mail app, pre-filled.
      const subject = encodeURIComponent(fill(t.subject, { name }))
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
      window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const label = status === 'sending' ? t.sending : status === 'sent' ? t.sent : t.send

  return (
    <section id="contact" className="section section--alt" tabIndex={-1} aria-labelledby="contact-title">
      <div className="container">
        <div className="contact">
          <div className="contact__intro">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 id="contact-title">{t.title}</h2>
            <p className="muted contact__text">{t.text}</p>
            <a href={`mailto:${person.email}`} className="contact__email link-accent">
              {person.email}
            </a>
            <div className="contact__social">
              {!isUnset(person.github) && (
                <a href={person.github} target="_blank" rel="noopener noreferrer">
                  {t.github} <span aria-hidden="true">↗</span>
                </a>
              )}
              {!isUnset(person.linkedin) && (
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
                  {t.linkedin} <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
          <form className="contact__form" onSubmit={onSubmit}>
            <label className="field">
              {t.name}
              <input type="text" name="name" required autoComplete="name" placeholder={t.namePlaceholder} />
            </label>
            <label className="field">
              {t.email}
              <input type="email" name="email" required autoComplete="email" placeholder={t.emailPlaceholder} />
            </label>
            <label className="field">
              {t.message}
              <textarea name="message" rows={5} required placeholder={t.messagePlaceholder} />
            </label>
            <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'sending'}>
              {label}
            </button>
            <p role="status" className="form-error">
              {status === 'error' ? t.error : ''}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
