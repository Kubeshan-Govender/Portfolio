import { useState } from 'react'
import { asset, certifications, copy, fill, type Certificate, type CertificationGroup } from '../content'

function CertLink({ cert }: { cert: Certificate }) {
  const t = copy.certifications
  return (
    <li className="cert">
      <a href={asset(cert.file)} target="_blank" rel="noopener noreferrer" className="cert__link">
        <span className="cert__title">{cert.title}</span>
        <span className="cert__sub">{cert.sub}</span>
        <span className="sr-only"> (opens certificate image in a new tab)</span>
      </a>
      {cert.verify && (
        <a href={cert.verify} target="_blank" rel="noopener noreferrer" className="cert__verify link-accent">
          {t.verify} <span aria-hidden="true">↗</span>
        </a>
      )}
    </li>
  )
}

function Group({ group }: { group: CertificationGroup }) {
  const t = copy.certifications
  const limit = group.collapse ?? group.items.length
  const [open, setOpen] = useState(false)
  const shown = open ? group.items : group.items.slice(0, limit)
  const hidden = group.items.length - limit
  const listId = `certs-${group.issuer.replace(/\W+/g, '-').toLowerCase()}`

  return (
    <div className="card cert-group">
      <div className="cert-group__head">
        <h3>{group.issuer}</h3>
        <span className="cert-group__count">{group.items.length}</span>
      </div>
      <p className="cert-group__note">{group.note}</p>
      <ul className="cert-list" role="list" id={listId}>
        {shown.map((c) => (
          <CertLink key={c.file} cert={c} />
        ))}
      </ul>
      {hidden > 0 && (
        <button type="button" className="btn btn--ghost" aria-expanded={open} aria-controls={listId} onClick={() => setOpen(!open)}>
          {open ? t.showFewer : fill(t.showAll, { count: group.items.length })}
        </button>
      )}
    </div>
  )
}

export default function Certifications() {
  const t = copy.certifications
  return (
    <section id="certifications" className="section" tabIndex={-1} aria-labelledby="certifications-title">
      <div className="container section__inner">
        <div className="section-title">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="certifications-title">{t.title}</h2>
          <p className="muted section-intro">{t.intro}</p>
        </div>
        <div className="cert-grid">
          {certifications.map((g) => (
            <Group key={g.issuer} group={g} />
          ))}
        </div>
      </div>
    </section>
  )
}
