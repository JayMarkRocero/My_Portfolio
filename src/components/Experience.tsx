import Reveal from './Reveal'

const experiences = [
  {
    period: '2026 — PRESENT',
    title: 'Rosario Dairy — Inventory & POS System',
    type: 'BSIT Capstone Project',
    description: 'Frontend development for an inventory and point-of-sale system, including staff-facing pages, role-based access, inventory workflows, and analytics dashboards.',
  },
  {
    period: '2026',
    title: 'Containerization Coursework',
    type: 'Service Management Coursework',
    description: 'Red Hat DO188 Podman exercises covering namespaces, cgroups, OCI images, and private container registries.',
  },
  {
    period: '2024',
    title: 'ISP Monitoring System',
    type: 'IT 222 Course Project',
    description: 'Group project covering stored procedures, database views, audit logging, and password hashing using Flask, Python, and SQL.',
  },
  {
    period: '2024 — PRESENT',
    title: 'Practice projects & GitHub uploads',
    type: 'Self-directed learning',
    description: 'Ongoing React, Flutter, Expo, database, API, and Git exercises documented through personal repositories.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="content-shell">
        <Reveal>
          <header className="section-header">
            <p>02 / EXPERIENCE</p>
            <h2>Work & learning <span>history.</span></h2>
          </header>
        </Reveal>
        <div className="timeline">
          {experiences.map((item, index) => (
            <Reveal key={item.title} delay={70 + index * 60}>
              <article className="timeline-entry">
                <time>{item.period}</time>
                <div>
                  <p className="kicker">{item.type}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
