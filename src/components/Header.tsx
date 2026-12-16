import { asset, copy, person } from '../content'

export default function Header() {
  const t = copy.nav
  return (
    <header className="site-header">
      <nav aria-label="Main" className="container site-header__nav">
        <a href="#top" className="brand">
          <span className="brand__mark" aria-hidden="true">
            {person.initials}
          </span>
          <span className="brand__text">
            <span className="brand__name">{person.name}</span>
            <span className="brand__role">{person.role}</span>
          </span>
        </a>
        <div className="site-header__links">
          <a href="#experience">{t.experience}</a>
          <a href="#projects">{t.projects}</a>
          <a href="#skills">{t.skills}</a>
          <a href="#certifications">{t.certifications}</a>
          <a href="#contact">{t.contact}</a>
          <a href={asset(person.cvPdf)} download className="btn btn--primary btn--sm">
            {t.downloadCv}
          </a>
        </div>
      </nav>
    </header>
  )
}
