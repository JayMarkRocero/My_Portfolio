import { GraduationCap, MapPin, Briefcase, Zap } from 'lucide-react'

// ─── About Section ──────────────────────────────────────────────────────────
// Edit: personal summary paragraphs, timeline entries, and quick-facts below.

const timeline = [
  {
    year: '2023-2024',
    title: 'Enrolled in BSIT',
    desc: 'Wrote my first lines of code and fell in love with building things. Started with HTML, CSS, and JavaScript.',
    color: '#7c3aed',
  },
  {
    year: '2024-2025',
    title: '2nd Year of BSIT',
    desc: 'Began my formal Information Technology studies, diving deep into data structures, algorithms, and software engineering.',
    color: '#06b6d4',
  },
  {
    year: '2025-2026',
    title: 'First Real-World Projects',
    desc: 'Built and deployed full-stack web applications for real clients. Learned to handle databases, APIs, and cloud deployments.',
    color: '#a78bfa',
  },
  {
    year: '2026-2027',
    title: 'Graduation (Upcoming)',
    desc: 'Final semester of BSIT. Actively seeking internships, freelance work, and full-time software engineering roles.',
    color: '#86efac',
  },
]

const quickFacts = [
  { icon: GraduationCap, label: 'Degree', value: 'BSIT (Expected 2027)' },
  { icon: MapPin, label: 'Location', value: 'Philippines' },
  { icon: Briefcase, label: 'Status', value: 'Open to Opportunities' },
  { icon: Zap, label: 'Focus', value: 'Web & Mobile Dev' },
]

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Section header */}
        <div style={{ marginBottom: 64 }}>
          <p
            className="font-mono"
            style={{ color: '#06b6d4', fontSize: 13, marginBottom: 12, letterSpacing: '0.1em' }}
          >
            01 / ABOUT ME
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 900,
              margin: 0,
              letterSpacing: '-0.03em',
              color: '#eeeef5',
            }}
          >
            The person behind
            <br />
            <span className="gradient-text">the code.</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }} className="about-grid">

          {/* Left: bio + quick facts */}
          <div>
            <div
              className="glass"
              style={{
                borderRadius: 16,
                padding: 32,
                marginBottom: 24,
                borderLeft: '3px solid rgba(124,58,237,0.5)',
              }}
            >
              <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: 1.75, color: 'rgba(238,238,245,0.8)' }}>
                I'm a 4th-year BSIT student with a deep passion for software development and problem-solving.
                I believe great software isn't just functional — it should be fast, beautiful, and genuinely useful.
              </p>
              <p style={{ margin: '0 0 16px', fontSize: 16, lineHeight: 1.75, color: 'rgba(238,238,245,0.8)' }}>
                I've spent the past few years building real-world web and mobile applications,
                working across the full stack from React frontends to Node.js APIs to SQL/NoSQL databases.
                I learn fast, ship thoughtfully, and always push for quality.
              </p>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.75, color: 'rgba(238,238,245,0.8)' }}>
                Currently open to internships, freelance projects, and full-time roles after graduation.
                If you have an interesting challenge, let's build something together.
              </p>
            </div>

            {/* Quick facts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {quickFacts.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="glass"
                  style={{
                    padding: '14px 16px',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    transition: 'all 0.2s ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background = 'rgba(124,58,237,0.1)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(124,58,237,0.3)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background = ''
                    ;(e.currentTarget as HTMLElement).style.borderColor = ''
                  }}
                >
                  <Icon size={20} strokeWidth={1.75} color="#c4b5fd" />
                  <div>
                    <p style={{ margin: 0, fontSize: 11, color: '#8b8baa' }}>{label}</p>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#eeeef5' }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Timeline */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'absolute',
                left: 22,
                top: 0,
                bottom: 0,
                width: 1,
                background: 'linear-gradient(to bottom, rgba(124,58,237,0.6), rgba(6,182,212,0.3), transparent)',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {timeline.map(({ year, title, desc, color }) => (
                <div
                  key={year}
                  style={{
                    display: 'flex',
                    gap: 20,
                    paddingLeft: 0,
                    position: 'relative',
                  }}
                >
                  {/* Dot */}
                  <div style={{ flexShrink: 0, width: 44, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: color,
                        boxShadow: `0 0 12px ${color}`,
                        marginTop: 16,
                        flexShrink: 0,
                      }}
                    />
                  </div>
                  <div
                    className="glass"
                    style={{
                      padding: '16px 20px',
                      borderRadius: 12,
                      flex: 1,
                      marginBottom: 16,
                      borderLeft: `2px solid ${color}30`,
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      ;(e.currentTarget as HTMLElement).style.borderLeftColor = color
                      ;(e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'
                    }}
                    onMouseLeave={(e) => {
                      ;(e.currentTarget as HTMLElement).style.borderLeftColor = `${color}30`
                      ;(e.currentTarget as HTMLElement).style.background = ''
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{ fontSize: 11, color, letterSpacing: '0.05em', fontWeight: 500 }}
                    >
                      {year}
                    </span>
                    <h3
                      className="font-display"
                      style={{ margin: '4px 0 8px', fontSize: 16, fontWeight: 700, color: '#eeeef5' }}
                    >
                      {title}
                    </h3>
                    <p style={{ margin: 0, fontSize: 14, color: '#8b8baa', lineHeight: 1.6 }}>
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}