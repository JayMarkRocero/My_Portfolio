// ─── Experience Section ──────────────────────────────────────────────────────
// Edit: add entries to each category array below.

type ExperienceEntry = {
  title: string
  org: string
  period: string
  description: string
  tech: string[]
  color: string
}

const academic: ExperienceEntry[] = [
  {
    title: 'Capstone Project — Smart Inventory System',
    org: 'University of Technology',
    period: '2024 – Present',
    description:
      'Developing a full-stack inventory management system with barcode scanning, real-time stock tracking, and PDF report generation for our thesis project.',
    tech: ['React', 'Laravel', 'MySQL', 'Chart.js'],
    color: '#7c3aed',
  },
  {
    title: 'Web Development Course Project',
    org: 'University of Technology',
    period: '2023',
    description:
      'Built a social media web app with authentication, posts, comments, and follow system as a semester-long project.',
    tech: ['PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    color: '#a78bfa',
  },
  {
    title: 'Database Systems Final Project',
    org: 'University of Technology',
    period: '2022',
    description:
      'Designed and implemented a normalized relational database for a library management system, including stored procedures, triggers, and a PHP frontend.',
    tech: ['MySQL', 'PHP', 'ER Modeling'],
    color: '#c4b5fd',
  },
]

const freelance: ExperienceEntry[] = [
  {
    title: 'E-Commerce Website',
    org: 'Freelance Client — Local Business',
    period: '2024',
    description:
      'Built a product catalogue and order system for a local clothing brand. Included an admin panel for inventory and order management.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    color: '#06b6d4',
  },
  {
    title: 'Company Profile Website',
    org: 'Freelance Client — Construction Firm',
    period: '2023',
    description:
      'Designed and developed a responsive company profile website with a project portfolio, contact form, and Google Maps integration.',
    tech: ['HTML', 'CSS', 'JavaScript', 'EmailJS'],
    color: '#67e8f9',
  },
]

const personal: ExperienceEntry[] = [
  {
    title: 'Open Source Contributions',
    org: 'GitHub',
    period: '2023 – Present',
    description:
      'Contributing bug fixes and documentation improvements to several React and Node.js open-source projects.',
    tech: ['React', 'TypeScript', 'GitHub'],
    color: '#86efac',
  },
  {
    title: 'Personal Projects Portfolio',
    org: 'Self-Directed',
    period: '2022 – Present',
    description:
      'Continuously building and shipping side projects to explore new technologies, from mobile apps to API services.',
    tech: ['React Native', 'Next.js', 'Supabase'],
    color: '#f59e0b',
  },
]

const internship: ExperienceEntry[] = [
  {
    title: 'Internship — Coming Soon',
    org: 'Future Employer',
    period: '2025',
    description:
      'Actively seeking a software engineering or full-stack development internship. This section will be updated once I secure a placement.',
    tech: ['TBD'],
    color: '#8b8baa',
  },
]

type Category = {
  label: string
  icon: string
  entries: ExperienceEntry[]
}

const categories: Category[] = [
  { label: 'Academic Projects', icon: '🎓', entries: academic },
  { label: 'Freelance', icon: '💼', entries: freelance },
  { label: 'Personal', icon: '⚡', entries: personal },
  { label: 'Internship', icon: '🏢', entries: internship },
]

function EntryCard({ entry }: { entry: ExperienceEntry }) {
  return (
    <div
      className="glass"
      style={{
        borderRadius: 14,
        padding: '20px 22px',
        borderLeft: `3px solid ${entry.color}50`,
        transition: 'all 0.25s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderLeftColor = entry.color
        el.style.background = 'rgba(255,255,255,0.06)'
        el.style.transform = 'translateX(4px)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderLeftColor = `${entry.color}50`
        el.style.background = ''
        el.style.transform = ''
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap', marginBottom: 8 }}>
        <div>
          <h3
            className="font-display"
            style={{ margin: '0 0 4px', fontSize: 16, fontWeight: 700, color: '#eeeef5' }}
          >
            {entry.title}
          </h3>
          <p style={{ margin: 0, fontSize: 13, color: entry.color, fontWeight: 600 }}>
            {entry.org}
          </p>
        </div>
        <span
          className="font-mono"
          style={{
            padding: '3px 10px',
            borderRadius: 100,
            fontSize: 11,
            background: `${entry.color}15`,
            border: `1px solid ${entry.color}30`,
            color: entry.color,
            whiteSpace: 'nowrap',
          }}
        >
          {entry.period}
        </span>
      </div>
      <p style={{ margin: '0 0 14px', fontSize: 13, color: '#8b8baa', lineHeight: 1.65 }}>
        {entry.description}
      </p>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {entry.tech.map((t) => (
          <span
            key={t}
            className="font-mono"
            style={{
              padding: '2px 8px',
              borderRadius: 4,
              fontSize: 10,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.07)',
              color: 'rgba(238,238,245,0.55)',
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding" style={{ background: 'rgba(255,255,255,0.015)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: 52 }}>
          <p className="font-mono" style={{ color: '#06b6d4', fontSize: 13, marginBottom: 12, letterSpacing: '0.1em' }}>
            04 / EXPERIENCE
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
            Work & learning
            <br />
            <span className="gradient-text">history.</span>
          </h2>
        </div>

        {/* Category groups */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 52 }}>
          {categories.map(({ label, icon, entries }) => (
            <div key={label}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <span style={{ fontSize: 20 }}>{icon}</span>
                <h3
                  className="font-display"
                  style={{ margin: 0, fontSize: 20, fontWeight: 800, color: '#eeeef5' }}
                >
                  {label}
                </h3>
                <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)', marginLeft: 12 }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {entries.map((entry) => (
                  <EntryCard key={entry.title} entry={entry} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
