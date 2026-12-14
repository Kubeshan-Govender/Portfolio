import { useEffect } from 'react'
import { copy } from './content'
import { useViewMode } from './hooks/useViewMode'
import Header from './components/Header'
import Hero from './components/Hero'
import GameMap from './components/GameMap'
import ClassicTimeline from './components/ClassicTimeline'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [view, setView] = useViewMode()

  // The page renders after the browser's own hash jump, so honour #map etc. on first load.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        {copy.skipLink}
      </a>
      <Header view={view} onViewChange={setView} />
      <main id="main" tabIndex={-1}>
        <Hero />
        {view === 'game' ? <GameMap /> : <ClassicTimeline />}
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
