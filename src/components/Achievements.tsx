import { Award, Calendar, CheckCircle2, BadgeCheck } from 'lucide-react'
import { SiRedhat } from 'react-icons/si'
import Reveal from './Reveal'

type Achievement = {
  title: string
  issuer: string
  code?: string
  date: string
  status: string
  description: string
  badgeNote?: string
  brand: 'philnits' | 'redhat'
}

const achievements: Achievement[] = [
  {
    title: 'PhilNITS Passer',
    issuer: 'Philippine National IT Standards (PhilNITS)',
    date: 'Result received: November 26, 2026',
    status: 'Passed',
    description: 'Successfully passed the PhilNITS examination.',
    brand: 'philnits',
  },
  {
    title: 'Red Hat Application Development I: Programming in Java EE 7.0',
    issuer: 'Red Hat Training',
    code: 'AD183',
    date: 'July 25 – August 31, 2026',
    status: 'Completed (100%)',
    description: 'Completed Red Hat Application Development I coursework covering Java EE 7.0 application development.',
    badgeNote: 'Downloadable digital badge available',
    brand: 'redhat',
  },
  {
    title: 'Red Hat OpenShift Development I: Introduction to Containers with Podman 4.18',
    issuer: 'Red Hat Training',
    code: 'DO188',
    date: 'June 24 – July 31, 2026',
    status: 'Completed (100%)',
    description: 'Completed Red Hat OpenShift Development I coursework introducing containers with Podman 4.18.',
    badgeNote: 'Downloadable digital badge available',
    brand: 'redhat',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding">
      <div className="content-shell">
        <Reveal>
          <header className="section-header">
            <p>04 / ACHIEVEMENTS</p>
            <h2>Achievements & <span>Professional Development.</span></h2>
          </header>
        </Reveal>
        <Reveal delay={80}>
          <div className="achievements-grid">
            {achievements.map((item) => (
              <article className="achievement-card" key={item.title}>
                <div className="achievement-top">
                  <div className={`achievement-icon ${item.brand === 'redhat' ? 'is-redhat' : ''}`}>
                    {item.brand === 'redhat' ? <SiRedhat size={20} /> : <Award size={20} strokeWidth={1.8} />}
                  </div>
                  <div className="achievement-badges">
                    {item.code && <span className="achievement-code">{item.code}</span>}
                    <span className="achievement-status">
                      <CheckCircle2 size={12} /> {item.status}
                    </span>
                  </div>
                </div>
                <p className="kicker">{item.issuer}</p>
                <h3>{item.title}</h3>
                <p className="achievement-description">{item.description}</p>
                <div className="achievement-meta">
                  <span>
                    <Calendar size={13} /> {item.date}
                  </span>
                  {item.badgeNote && (
                    <span className="achievement-badge-note">
                      <BadgeCheck size={13} /> {item.badgeNote}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
