// ─── Portfolio App ────────────────────────────────────────────────────────────
// Sections are imported from src/components/. Edit each file independently.
//
// File map:
//   Navbar      → src/components/Navbar.tsx
//   Hero        → src/components/Hero.tsx
//   About       → src/components/About.tsx
//   Skills      → src/components/Skills.tsx
//   Projects    → src/components/Projects.tsx
//   Experience  → src/components/Experience.tsx
//   Contact     → src/components/Contact.tsx
//   FloatingOrbs→ src/components/FloatingOrbs.tsx  (background ambient blobs)

import FloatingOrbs from './components/FloatingOrbs'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'

export default function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#07070f' }}>
      {/* Ambient background — fixed behind everything */}
      <FloatingOrbs />

      {/* Fixed navigation */}
      <Navbar />

      {/* Page sections — stacked in scroll order */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  )
}
