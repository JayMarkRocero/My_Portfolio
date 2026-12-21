import { SiGithub } from 'react-icons/si'
import Reveal from './Reveal'

const projects = [
  {
    title: 'Rosario Dairy — Inventory & POS',
    category: 'Capstone · Full-stack',
    description:
      'Design and Implementation of Integrated Inventory and POS System with Predictive Analytics for Rosario Dairy — an integrated inventory and point-of-sale system for a family-owned dairy business, with staff workflows and SARIMA-based predictive analytics.',
    role: 'Frontend Developer',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts'],
    github: 'https://github.com/JayMarkRocero/Rosario-Dairy-Capstone',
  },
  {
    title: 'VisionAI',
    category: 'Mobile app',
    description:
      'A camera application that uses Google Gemini to analyze captured images and stores scan history in Supabase.',
    role: 'Mobile Developer',
    tech: ['React Native', 'Expo', 'TypeScript', 'Gemini API', 'Supabase'],
    github: 'https://github.com/JayMarkRocero/vision-ai',
  },
  {
    title: 'Food Finder',
    category: 'Mobile app',
    description:
      'A Flutter recipe application with dietary filters, serving calculations, shopping lists, and custom recipe management.',
    role: 'Mobile Developer',
    tech: ['Flutter', 'Dart', 'Provider'],
    github: 'https://github.com/JayMarkRocero/food_finder',
  },
  {
    title: 'Camera Motion',
    category: 'Interactive photo booth',
    description:
      'An interactive camera-based photo booth application featuring hand tracking, gesture detection, and interactive visual effects.',
    role: 'Developer',
    tech: ['Hand Tracking', 'Gesture Detection', 'Visual Effects', 'Camera Input'],
    github: 'https://github.com/JayMarkRocero/camera-motion',
  },
  {
    title: 'Dayflow App',
    category: 'Productivity app',
    description:
      'A practical productivity application focused on to-do list and task management alongside real-time time and weather information.',
    role: 'Developer',
    tech: ['Task Management', 'Time Info', 'Weather Info'],
    github: 'https://github.com/JayMarkRocero/dayflow_app',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding section-muted">
      <div className="content-shell">
        <Reveal>
          <header className="section-header">
            <p>05 / PROJECTS</p>
            <h2>Selected <span>work.</span></h2>
          </header>
        </Reveal>
        <Reveal delay={80}>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-index">{String(index + 1).padStart(2, '0')}</div>
                <p className="kicker">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-footer">
                  <p className="project-role"><strong>Contribution:</strong> {project.role}</p>
                  <div className="tech-list">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
                  <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                    <SiGithub size={15} /> View on GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
