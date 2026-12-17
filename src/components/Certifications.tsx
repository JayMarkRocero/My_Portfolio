import { Award } from 'lucide-react'
import Reveal from './Reveal'

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <div className="content-shell">
        <Reveal>
          <header className="section-header">
            <p>07 / CERTIFICATIONS</p>
            <h2>Credentials & <span>learning.</span></h2>
          </header>
        </Reveal>
        <Reveal delay={80}>
          <div className="certification-empty">
            <Award size={22} />
            <div>
              <h3>Certifications will appear here</h3>
              <p>No certifications have been added yet.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
