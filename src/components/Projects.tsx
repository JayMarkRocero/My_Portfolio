import { useState } from 'react'

// ─── Projects Section ────────────────────────────────────────────────────────
// Edit: add projects to the `projects` array below. Each project has:
//   title, category, description, tech[], role, features[], challenge, solution, github

type Project = {
  title: string
  category: 'Web App' | 'Mobile App' | 'Full-Stack' | 'API'
  description: string
  tech: string[]
  role: string
  features: string[]
  challenge: string
  solution: string
  github: string
  accent: string
  emoji: string
}

const projects: Project[] = [
  {
    title: 'Rosario Dairy — Inventory & POS System',
    category: 'Full-Stack',
    description:
      'Capstone team project: an integrated inventory and point-of-sale system with predictive analytics, built for Rosario Dairy, a family-owned dairy business.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'Framer Motion', 'React Router'],
    role: 'Frontend Developer',
    features: [
      'Staff-facing POS, Orders, Sales History, and Inventory pages',
      'Role-based access control (Admin/Manager and Staff/Cashier)',
      'FEFO (First-Expired-First-Out) inventory tracking',
      'SARIMA-based predictive analytics dashboard',
    ],
    challenge:
      'Keeping a large set of admin and staff pages visually consistent — filters, tables, and pagination — across a team codebase inherited from a Figma scaffold export.',
    solution:
      'Built a shared component library with a centralized color system and a reusable enhanced table (with export, count, and pagination props), and standardized a fixed filter-row layout across every page.',
    github: 'https://github.com/JayMarkRocero/Rosario-Dairy-Capstone', // TODO: add your capstone repo link (or leave # if private)
    accent: '#7c3aed',
    emoji: '🥛',
  },
  {
    title: 'VisionAI — Camera Vision Analysis App',
    category: 'Mobile App',
    description:
      'A mobile app that captures photos and uses Google Gemini to analyze and describe what the camera sees, with saved history for past scans.',
    tech: ['React Native', 'Expo', 'Expo Router', 'TypeScript', 'Gemini API', 'Supabase'],
    role: 'Mobile Developer',
    features: [
      'Camera capture with live preview',
      'AI-powered image analysis via Gemini 2.5 Flash',
      'Scan history backed by Supabase',
      'Responsive layout across phones and tablets',
    ],
    challenge:
      'Handling device-specific quirks — a tablet-detection bug triggered by landscape rotation, a deprecated Gemini model, and a changed expo-file-system API.',
    solution:
      'Migrated to the current Gemini 2.5 Flash model, patched the file-system calls to the new API, and fixed orientation-based layout detection and scroll behavior for cut-off content.',
    github: 'https://github.com/JayMarkRocero/vision-ai', // TODO: add your VisionAI repo link
    accent: '#06b6d4',
    emoji: '📷',
  },
  {
    title: 'Food Finder',
    category: 'Mobile App',
    description:
      'A Flutter recipe app for browsing, filtering, and managing recipes, built as an individual learning project with a clean, provider-based architecture.',
    tech: ['Flutter', 'Dart', 'Provider'],
    role: 'Mobile Developer',
    features: [
      'Search and dietary filters across 13 recipes in five cuisines',
      'Serving size calculator with live ingredient scaling',
      'Shopping list generation',
      'Full CRUD for user-created custom recipes',
    ],
    challenge: 'Structuring the app so filtering, custom recipes, and static seed data could all coexist cleanly.',
    solution:
      'Used Provider for state management with a clean architecture split into models, providers, screens, and widgets, and shipped builds through GitHub Actions to work around limited local hardware.',
    github: 'https://github.com/JayMarkRocero/food_finder', // TODO: add your Recipe Finder repo link
    accent: '#86efac',
    emoji: '🍳',
  },
]

const filters = ['All', 'Full-Stack', 'Web App', 'Mobile App', 'API']

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [expanded, setExpanded] = useState<string | null>(null)

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="section-padding">
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: 52 }}>
          <p className="font-mono" style={{ color: '#06b6d4', fontSize: 13, marginBottom: 12, letterSpacing: '0.1em' }}>
            03 / PROJECTS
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
            Things I've
            <br />
            <span className="gradient-text">built & shipped.</span>
          </h2>
        </div>

        {/* Filter buttons */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 36 }}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '7px 16px',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                border: filter === f ? '1px solid rgba(124,58,237,0.5)' : '1px solid rgba(255,255,255,0.08)',
                background: filter === f ? 'rgba(124,58,237,0.18)' : 'rgba(255,255,255,0.04)',
                color: filter === f ? '#c4b5fd' : '#8b8baa',
                transition: 'all 0.2s ease',
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {visible.map((project) => {
            const isExpanded = expanded === project.title
            return (
              <div
                key={project.title}
                className="glass"
                style={{
                  borderRadius: 18,
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  borderTop: `2px solid ${project.accent}40`,
                  display: 'flex',
                  flexDirection: 'column',
                }}
                onMouseEnter={(e) => {
                  if (!isExpanded) {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translateY(-6px)'
                    el.style.boxShadow = `0 20px 48px ${project.accent}20`
                    el.style.borderTopColor = project.accent
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isExpanded) {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = ''
                    el.style.boxShadow = ''
                    el.style.borderTopColor = `${project.accent}40`
                  }
                }}
              >
                {/* Card header / preview area */}
                <div
                  style={{
                    height: 140,
                    background: `linear-gradient(135deg, ${project.accent}18 0%, rgba(7,7,15,0.5) 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Decorative rings */}
                  <div
                    style={{
                      position: 'absolute',
                      width: 160,
                      height: 160,
                      borderRadius: '50%',
                      border: `1px solid ${project.accent}20`,
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      width: 100,
                      height: 100,
                      borderRadius: '50%',
                      border: `1px solid ${project.accent}30`,
                    }}
                  />
                  <span style={{ fontSize: 48, position: 'relative' }}>{project.emoji}</span>
                  {/* Category badge */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      padding: '3px 10px',
                      borderRadius: 100,
                      fontSize: 10,
                      fontWeight: 700,
                      background: `${project.accent}20`,
                      border: `1px solid ${project.accent}40`,
                      color: project.accent,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {project.category}
                  </div>
                </div>

                {/* Card body */}
                <div style={{ padding: '20px 22px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3
                    className="font-display"
                    style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 800, color: '#eeeef5' }}
                  >
                    {project.title}
                  </h3>
                  <p style={{ margin: '0 0 16px', fontSize: 13, color: '#8b8baa', lineHeight: 1.6, flex: 1 }}>
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono"
                        style={{
                          padding: '2px 8px',
                          borderRadius: 4,
                          fontSize: 10,
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: 'rgba(238,238,245,0.6)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Expand toggle */}
                  <button
                    onClick={() => setExpanded(isExpanded ? null : project.title)}
                    style={{
                      padding: '8px',
                      borderRadius: 8,
                      border: `1px solid ${project.accent}30`,
                      background: `${project.accent}10`,
                      color: project.accent,
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                      marginBottom: 12,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {isExpanded ? '▲ Less Details' : '▼ View Case Study'}
                  </button>

                  {/* Expanded case study */}
                  {isExpanded && (
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 16, marginBottom: 12 }}>
                      <p className="font-mono" style={{ fontSize: 10, color: '#8b8baa', letterSpacing: '0.08em', marginBottom: 8 }}>
                        ROLE
                      </p>
                      <p style={{ margin: '0 0 14px', fontSize: 13, color: '#c4b5fd', fontWeight: 600 }}>
                        {project.role}
                      </p>
                      <p className="font-mono" style={{ fontSize: 10, color: '#8b8baa', letterSpacing: '0.08em', marginBottom: 8 }}>
                        KEY FEATURES
                      </p>
                      <ul style={{ margin: '0 0 14px', padding: '0 0 0 16px' }}>
                        {project.features.map((f) => (
                          <li key={f} style={{ fontSize: 13, color: 'rgba(238,238,245,0.75)', lineHeight: 1.7 }}>
                            {f}
                          </li>
                        ))}
                      </ul>
                      <p className="font-mono" style={{ fontSize: 10, color: '#8b8baa', letterSpacing: '0.08em', marginBottom: 6 }}>
                        CHALLENGE
                      </p>
                      <p style={{ margin: '0 0 14px', fontSize: 13, color: 'rgba(238,238,245,0.75)', lineHeight: 1.6 }}>
                        {project.challenge}
                      </p>
                      <p className="font-mono" style={{ fontSize: 10, color: '#8b8baa', letterSpacing: '0.08em', marginBottom: 6 }}>
                        SOLUTION
                      </p>
                      <p style={{ margin: 0, fontSize: 13, color: 'rgba(238,238,245,0.75)', lineHeight: 1.6 }}>
                        {project.solution}
                      </p>
                    </div>
                  )}

                  {/* Link */}
                  
                  <a href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="glass"
                    style={{
                      textDecoration: 'none',
                      padding: '8px 14px',
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#eeeef5',
                      transition: 'all 0.2s ease',
                      textAlign: 'center',
                      display: 'block',
                    }}
                    onMouseEnter={(e) => {
                      ;(e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'
                    }}
                    onMouseLeave={(e) => {
                      ;(e.currentTarget as HTMLElement).style.background = ''
                    }}
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}