import { useState } from 'react'
import type { IconType } from 'react-icons'
import {
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiPhp,
  SiFlutter,
  SiExpo,
  SiMysql,
  SiMongodb,
  SiFirebase,
  SiSupabase,
  SiVercel,
  SiDocker,
  SiGit,
  SiFigma,
  SiPostman,
  SiFramer,
} from 'react-icons/si'
import { FaAws } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'
import { TbApi, TbDeviceMobile } from 'react-icons/tb'

// ─── Skills Section ──────────────────────────────────────────────────────────
// Edit: add/remove skills in each category, adjust proficiency 0-100.
// Icons come from react-icons (mostly the Simple Icons "Si..." set, plus a
// couple from Font Awesome "Fa..." and VS Code's own "Vsc..." set where the
// Simple Icons name didn't match). Browse exact export names at
// https://react-icons.github.io/react-icons/icons/si before adding new ones —
// icon names occasionally change between package versions.

type Skill = { name: string; level: number; icon: IconType }

const categories: { label: string; icon: string; color: string; skills: Skill[] }[] = [
  {
    label: 'Frontend',
    icon: '🖥️',
    color: '#7c3aed',
    skills: [
      { name: 'React', level: 88, icon: SiReact },
      { name: 'TypeScript', level: 80, icon: SiTypescript },
      { name: 'Next.js', level: 75, icon: SiNextdotjs },
      { name: 'Tailwind CSS', level: 90, icon: SiTailwindcss },
      { name: 'HTML/CSS', level: 95, icon: SiHtml5 },
    ],
  },
  {
    label: 'Backend',
    icon: '⚙️',
    color: '#06b6d4',
    skills: [
      { name: 'Node.js', level: 82, icon: SiNodedotjs },
      { name: 'TypeScript', level: 80, icon: SiTypescript },
      { name: 'REST APIs', level: 85, icon: TbApi },
      { name: 'Python', level: 70, icon: SiPython },
      { name: 'PostgreSQL', level: 68, icon: SiPostgresql },
      { name: 'PHP', level: 65, icon: SiPhp },
    ],
  },
  {
    label: 'Mobile',
    icon: '📱',
    color: '#a78bfa',
    skills: [
      { name: 'React Native', level: 75, icon: TbDeviceMobile },
      { name: 'Flutter', level: 65, icon: SiFlutter },
      { name: 'Expo', level: 72, icon: SiExpo },
    ],
  },
  {
    label: 'Database',
    icon: '🗄️',
    color: '#f59e0b',
    skills: [
      { name: 'MySQL', level: 82, icon: SiMysql },
      { name: 'PostgreSQL', level: 75, icon: SiPostgresql },
      { name: 'MongoDB', level: 78, icon: SiMongodb },
      { name: 'Firebase', level: 80, icon: SiFirebase },
      { name: 'Supabase', level: 70, icon: SiSupabase },
    ],
  },
  {
    label: 'Cloud & DevOps',
    icon: '☁️',
    color: '#67e8f9',
    skills: [
      { name: 'Vercel', level: 85, icon: SiVercel },
      { name: 'AWS (basics)', level: 55, icon: FaAws },
      { name: 'Docker', level: 60, icon: SiDocker },
      { name: 'Git & GitHub', level: 90, icon: SiGit },
    ],
  },
  {
    label: 'Tools & UI/UX',
    icon: '🛠️',
    color: '#86efac',
    skills: [
      { name: 'Figma', level: 80, icon: SiFigma },
      { name: 'VS Code', level: 95, icon: VscVscode },
      { name: 'Postman', level: 85, icon: SiPostman },
      { name: 'Framer', level: 60, icon: SiFramer },
    ],
  },
]

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(categories[0].label)
  const current = categories.find((c) => c.label === activeCategory)!

  return (
    <section id="skills" className="section-padding" style={{ background: 'rgba(255,255,255,0.015)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Section header */}
        <div style={{ marginBottom: 52 }}>
          <p className="font-mono" style={{ color: '#06b6d4', fontSize: 13, marginBottom: 12, letterSpacing: '0.1em' }}>
            02 / SKILLS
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
            My Technical
            <br />
            <span className="gradient-text-cyan">Toolkit.</span>
          </h2>
        </div>

        {/* Category tabs */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            marginBottom: 40,
          }}
        >
          {categories.map(({ label, icon, color }) => (
            <button
              key={label}
              onClick={() => setActiveCategory(label)}
              style={{
                padding: '8px 16px',
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                border: activeCategory === label ? `1px solid ${color}40` : '1px solid rgba(255,255,255,0.08)',
                background: activeCategory === label ? `${color}18` : 'rgba(255,255,255,0.04)',
                color: activeCategory === label ? color : '#8b8baa',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>

        {/* Skills grid for selected category */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {current.skills.map(({ name, level, icon: Icon }) => (
            <div
              key={name}
              className="glass"
              style={{
                borderRadius: 14,
                padding: '20px 22px',
                transition: 'all 0.25s ease',
                cursor: 'default',
                borderTop: `2px solid ${current.color}30`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = 'rgba(255,255,255,0.07)'
                el.style.transform = 'translateY(-4px)'
                el.style.borderTopColor = current.color
                el.style.boxShadow = `0 12px 32px ${current.color}25`
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = ''
                el.style.transform = ''
                el.style.borderTopColor = `${current.color}30`
                el.style.boxShadow = ''
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Icon size={20} color={current.color} />
                  <span className="font-display" style={{ fontWeight: 700, fontSize: 15, color: '#eeeef5' }}>
                    {name}
                  </span>
                </div>
                <span
                  className="font-mono"
                  style={{ fontSize: 12, fontWeight: 600, color: current.color }}
                >
                  {level}%
                </span>
              </div>
              {/* Progress bar */}
              <div
                style={{
                  height: 4,
                  borderRadius: 2,
                  background: 'rgba(255,255,255,0.08)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${level}%`,
                    borderRadius: 2,
                    background: `linear-gradient(90deg, ${current.color}, ${current.color}aa)`,
                    boxShadow: `0 0 8px ${current.color}60`,
                    transition: 'width 0.6s ease',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Soft skills row */}
        <div style={{ marginTop: 48 }}>
          <p className="font-mono" style={{ fontSize: 12, color: '#8b8baa', letterSpacing: '0.08em', marginBottom: 16 }}>
            SOFT SKILLS
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {[
              'Fast Learner', 'Problem Solver', 'Team Player', 'Detail Oriented',
              'Communicative', 'Adaptable', 'Self-Motivated', 'Creative Thinker',
            ].map((skill) => (
              <span
                key={skill}
                className="glass"
                style={{
                  padding: '6px 14px',
                  borderRadius: 100,
                  fontSize: 13,
                  color: 'rgba(238,238,245,0.7)',
                  transition: 'all 0.2s ease',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.color = '#a78bfa'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(124,58,237,0.3)'
                  ;(e.currentTarget as HTMLElement).style.background = 'rgba(124,58,237,0.1)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.color = ''
                  ;(e.currentTarget as HTMLElement).style.borderColor = ''
                  ;(e.currentTarget as HTMLElement).style.background = ''
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}