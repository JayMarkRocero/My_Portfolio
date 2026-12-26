import { GraduationCap, MapPin, Briefcase, Code2 } from 'lucide-react'
import Reveal from './Reveal'

const facts = [
  { icon: GraduationCap, label: 'Degree', value: 'BSIT · Expected 2027' },
  { icon: MapPin, label: 'Location', value: 'Philippines' },
  { icon: Briefcase, label: 'Status', value: 'Open to internships & entry-level IT' },
  { icon: Code2, label: 'Focus', value: 'Frontend, QA & IT Support' },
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
        <Reveal delay={70}>
          <div className="about-layout">
            <Reveal variant="left" delay={80} className="reveal-card-wrap">
              <div className="about-copy">
                <p>
                  I am a fourth-year Bachelor of Science in Information Technology student majoring in
                  Service Management at Batangas State University.
                </p>
                <p>
                  I have experience developing frontend interfaces and working on academic and personal
                  software projects using technologies such as React, TypeScript, and Flutter. I am
                  also familiar with backend fundamentals, databases, and software testing.
                </p>
                <p>
                  I am interested in frontend development, IT support, and quality assurance, and I am
                  continuously improving my technical skills as I prepare for internships and
                  entry-level opportunities in IT.
                </p>
              </div>
            </Reveal>
            <div className="facts-grid">
              {facts.map(({ icon: Icon, label, value }, index) => (
                <Reveal key={label} delay={110 + index * 55} className="reveal-card-wrap">
                  <div className="fact-card">
                    <Icon size={19} strokeWidth={1.7} />
                    <div><p>{label}</p><strong>{value}</strong></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
