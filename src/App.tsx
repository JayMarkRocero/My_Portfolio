import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import LoadingScreen from './components/LoadingScreen'
import VisitorCounter from './components/VisitorCounter'

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('portfolio-loaded'))
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    if (!loading) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const visibleDuration = prefersReduced ? 300 : 950
    const fadeDuration = prefersReduced ? 50 : 350

    const exitTimer = window.setTimeout(() => {
      setExiting(true)
    }, visibleDuration)

    const unmountTimer = window.setTimeout(() => {
      setLoading(false)
      sessionStorage.setItem('portfolio-loaded', 'true')
    }, visibleDuration + fadeDuration)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(unmountTimer)
    }
  }, [loading])

  return (
    <div className="app-shell">
      {loading && <LoadingScreen exiting={exiting} />}
      <Navbar
        theme={theme}
        onThemeChange={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      />
      <main className="page-main">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Achievements />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <VisitorCounter />
    </div>
  )
}
