import { Award, Calendar, CheckCircle2, BadgeCheck } from 'lucide-react'
import { SiRedhat } from 'react-icons/si'
import Reveal from './Reveal'

type Achievement = {
  title: string
  issuer: string
  code?: string
  dates: string[]
  status: string
  description: string
  badgeNote?: string
  brand: 'philnits' | 'redhat'
}

const achievements: Achievement[] = [
  {
    title: 'PhilNITS Information Technology Passport Examination Passer',
    issuer: 'Philippine National IT Standards (PhilNITS)',
    dates: ['Examination date: October 25, 2026', 'Result received: November 26, 2026'],
    status: 'Passed',
    description: 'Successfully passed the PhilNITS Information Technology Passport examination.',
    brand: 'philnits',
  },
  {
    title: 'Red Hat Application Development I: Programming in Java EE 7.0',
    issuer: 'Red Hat Training · Professional Development',
    code: 'AD183',
    dates: ['Completion period: July 25 – August 31, 2026'],
    status: 'Completed (100%)',
    description:
      'Completed Red Hat Application Development I training coursework covering Java EE 7.0 application development.',
    badgeNote: 'Downloadable digital badge available',
    brand: 'redhat',
  },
  {
    title: 'Red Hat OpenShift Development I: Introduction to Containers with Podman 4.18',
    issuer: 'Red Hat Training · Professional Development',
    code: 'DO188',
    dates: ['Completion period: June 24 – July 31, 2026'],
    status: 'Completed (100%)',
    description:
      'Completed Red Hat OpenShift Development I training coursework introducing containers with Podman 4.18.',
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
        <div className="achievements-grid">
          {achievements.map((item, index) => (
            <Reveal key={item.title} delay={70 + index * 70} className="reveal-card-wrap">
              <article className="achievement-card">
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
                  {item.dates.map((dateLine) => (
                    <span key={dateLine}>
                      <Calendar size={13} /> {dateLine}
                    </span>
                  ))}
                  {item.badgeNote && (
                    <span className="achievement-badge-note">
                      <BadgeCheck size={13} /> {item.badgeNote}
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
