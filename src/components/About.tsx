import { GraduationCap, MapPin, Briefcase, Code2 } from 'lucide-react'
import Reveal from './Reveal'

const facts = [
  { icon: GraduationCap, label: 'Degree', value: 'BSIT · Expected 2027' },
  { icon: MapPin, label: 'Location', value: 'Philippines' },
  { icon: Briefcase, label: 'Status', value: 'Open to opportunities' },
  { icon: Code2, label: 'Focus', value: 'Web & mobile development' },
]

export default function About() {
  return (
    <section id="about" className="section-padding section-muted">
      <div className="content-shell">
        <Reveal>
          <header className="section-header">
            <p>01 / ABOUT</p>
            <h2>The person behind <span>the code.</span></h2>
          </header>
        </Reveal>
        <Reveal delay={80}>
          <div className="about-layout">
            <div className="about-copy">
              <p>I'm a fourth-year Bachelor of Science in Information Technology student at Batangas State University, specializing in Service Management.</p>
              <p>My work combines clean frontend engineering with practical system design. I enjoy turning complex workflows into clear, reliable interfaces and continuously improving the way teams and users interact with software.</p>
              <p>I'm currently seeking internships, freelance work, and opportunities to contribute to meaningful products after graduation.</p>
            </div>
            <div className="facts-grid">
              {facts.map(({ icon: Icon, label, value }) => (
                <div className="fact-card" key={label}>
                  <Icon size={19} strokeWidth={1.7} />
                  <div><p>{label}</p><strong>{value}</strong></div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
