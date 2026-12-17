import Reveal from './Reveal'

const groups = [
  { title: 'Programming languages', skills: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'Dart'] },
  { title: 'Frontend development', skills: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS', 'React Native', 'Flutter', 'Expo'] },
  { title: 'Backend development', skills: ['Node.js', 'Flask', 'REST APIs'] },
  { title: 'Database', skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Supabase'] },
  { title: 'Development tools', skills: ['Git', 'GitHub', 'Docker', 'Podman', 'VS Code', 'Postman', 'Figma', 'Vercel', 'AWS basics'] },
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
        <Reveal delay={80}>
          <div className="skills-grid">
            {groups.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div>
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
