import { useEffect } from 'react'
import { copy } from './content'
import { useViewMode } from './hooks/useViewMode'
import Header from './components/Header'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Section ids used by earlier versions of the site, so old links still land correctly.
const LEGACY_IDS: Record<string, string> = { map: 'experience', quests: 'projects' }

export default function App() {
  const [view, setView] = useViewMode()

  // The page renders after the browser's own hash jump, so honour #experience etc. on first load.
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    const id = LEGACY_IDS[hash] ?? hash
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        {copy.skipLink}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience view={view} onViewChange={setView} />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
