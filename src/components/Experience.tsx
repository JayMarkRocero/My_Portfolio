import { GraduationCap, Briefcase, Code2, Building2 } from 'lucide-react'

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
    title: 'Capstone — Inventory & POS System for Rosario Dairy',
    org: 'BSIT Capstone Project',
    period: '2026 – Present',
    description:
      'Building an integrated inventory and point-of-sale system with predictive analytics for a family-owned dairy business, as the frontend developer on a small team.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts'],
    color: '#7c3aed',
  },
  {
    title: 'ISP Monitoring System',
    org: 'IT 222 Course Project',
    period: '2025',
    description:
      'Built a Flask-based monitoring system covering stored procedures, database views, audit logging, and password hashing as part of a group project.',
    tech: ['Flask', 'Python', 'SQL'],
    color: '#a78bfa',
  },
  {
    title: 'Containerization Coursework (Red Hat DO188)',
    org: 'Service Management Coursework',
    period: '2025',
    description:
      'Worked through Podman lab exercises covering namespaces, cgroups, OCI images, and building and pushing container images to a private registry.',
    tech: ['Podman', 'Containers', 'Kubernetes concepts'],
    color: '#c4b5fd',
  },
]

const freelance: ExperienceEntry[] = []

const personal: ExperienceEntry[] = [
  {
    title: 'VisionAI — Camera Vision Analysis App',
    org: 'Personal Project',
    period: '2026',
    description:
      'A camera app that captures photos and uses Google Gemini to analyze and describe what it sees, with scan history stored in Supabase.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Gemini API'],
    color: '#06b6d4',
  },
  {
    title: 'Recipe Finder',
    org: 'Personal Project',
    period: '2026',
    description:
      'A Flutter recipe app with search, dietary filters, a serving size calculator, and full CRUD for custom recipes, built to practice Flutter and clean architecture.',
    tech: ['Flutter', 'Dart', 'Provider'],
    color: '#67e8f9',
  },
  {
    title: 'Practice & GitHub Uploads',
    org: 'Self-Directed',
    period: '2024 - Present',
    description:
      "Smaller exercises and coursework practice pushed to GitHub as I work through new tools and concepts — not polished products, but a running record of what I'm learning.",
    tech: ['React', 'Flutter', 'Git'],
    color: '#86efac',
  },
]

const internship: ExperienceEntry[] = [
  {
    title: 'Internship — Coming Soon',
    org: 'Future Employer',
    period: '2026',
    description:
      'Actively seeking a software engineering or full-stack development internship. This section will be updated once I secure a placement.',
    tech: ['TBD'],
    color: '#8b8baa',
  },
]

type Category = {
  label: string
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>
  entries: ExperienceEntry[]
  emptyMessage?: string
}

const categories: Category[] = [
  { label: 'Academic Projects', icon: GraduationCap, entries: academic },
  {
    label: 'Freelance',
    icon: Briefcase,
    entries: freelance,
    emptyMessage: "No freelance work yet — this section will grow as opportunities come up.",
  },
  { label: 'Personal', icon: Code2, entries: personal },
  { label: 'Internship', icon: Building2, entries: internship },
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

function EmptyState({ message }: { message: string }) {
  return (
    <div
      style={{
        borderRadius: 14,
        padding: '20px 22px',
        border: '1px dashed rgba(255,255,255,0.1)',
        fontSize: 13,
        color: '#8b8baa',
        fontStyle: 'italic',
      }}
    >
      {message}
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
          {categories.map(({ label, icon: Icon, entries, emptyMessage }) => (
            <div key={label}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <Icon size={20} strokeWidth={1.75} />
                <h3
                  className="font-display"
                  style={{ margin: 0, fontSize: 20, fontWeight: 800, color: '#eeeef5' }}
                >
                  {label}
                </h3>
                <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)', marginLeft: 12 }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {entries.length > 0
                  ? entries.map((entry) => <EntryCard key={entry.title} entry={entry} />)
                  : <EmptyState message={emptyMessage ?? 'Nothing here yet.'} />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}