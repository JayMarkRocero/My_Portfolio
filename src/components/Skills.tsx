import Reveal from './Reveal'

type SkillGroup = {
  title: string
  level: 'Used in Projects' | 'Studied & Practiced' | 'Tools & Local Environment'
  note?: string
  skills: string[]
}

const groups: SkillGroup[] = [
  {
    title: 'Frontend Development',
    level: 'Used in Projects',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Mobile Development',
    level: 'Used in Projects',
    skills: ['Flutter', 'Dart'],
  },
  {
    title: 'Backend Fundamentals',
    level: 'Studied & Practiced',
    note: 'Studied through academic coursework and practice exercises.',
    skills: ['PHP', 'Laravel', 'Python', 'Django'],
  },
  {
    title: 'Database Management',
    level: 'Studied & Practiced',
    note: 'Practiced SQL queries, schema design, and local database setup.',
    skills: ['PostgreSQL', 'MySQL'],
  },
  {
    title: 'Software Quality Assurance',
    level: 'Studied & Practiced',
    skills: [
      'Software Testing Fundamentals',
      'Test Case Preparation',
      'Bug Identification & Reporting',
      'Basic Software Testing Practices',
    ],
  },
  {
    title: 'Development Tools & Local Environment',
    level: 'Tools & Local Environment',
    note: 'XAMPP is used as a local MySQL development environment.',
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'XAMPP (Local MySQL)'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="content-shell">
        <Reveal>
          <header className="section-header">
            <p>06 / SKILLS</p>
            <h2>My technical <span>toolkit.</span></h2>
          </header>
        </Reveal>
        <div className="skills-grid">
          {groups.map((group, index) => (
            <Reveal key={group.title} delay={70 + index * 55} className="reveal-card-wrap">
              <article className="skill-group">
                <div className="skill-group-header">
                  <h3>{group.title}</h3>
                  <span className="skill-level-badge">{group.level}</span>
                </div>
                {group.note && <p className="skill-group-note">{group.note}</p>}
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
