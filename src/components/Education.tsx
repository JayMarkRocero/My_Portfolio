import { GraduationCap, MapPin } from 'lucide-react'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education" className="section-padding section-muted">
      <div className="content-shell">
        <Reveal>
          <header className="section-header">
            <p>03 / EDUCATION</p>
            <h2>Academic <span>foundation.</span></h2>
          </header>
        </Reveal>
        <Reveal delay={80}>
          <article className="education-card">
            <div className="education-icon"><GraduationCap size={24} /></div>
            <div>
              <p className="kicker">2023 — 2027</p>
              <h3>Bachelor of Science in Information Technology</h3>
              <p>Batangas State University</p>
            </div>
            <div className="education-meta">
              <span><MapPin size={14} /> Philippines</span>
              <span>Expected graduation: 2027</span>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
