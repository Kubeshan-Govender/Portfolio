import { copy, person } from '../content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>
          © {new Date().getFullYear()} {person.name}
        </span>
        <span>{copy.footer.note}</span>
      </div>
    </footer>
  )
}
