import { SiGithub } from 'react-icons/si'
import Reveal from './Reveal'

const projects = [
  {
    title: 'Rosario Dairy — Inventory & POS',
    category: 'Capstone · Featured',
    featured: true,
    description:
      'Design and Implementation of Integrated Inventory and POS System with Predictive Analytics for Rosario Dairy. Developed with our capstone group in collaboration with a client. Built frontend interfaces for inventory management, point-of-sale workflows, and analytics dashboards, connected frontend components to backend services, and collaborated on development and testing.',
    role: 'Frontend Developer (Group Capstone)',
    tech: ['React', 'TypeScript', 'Django', 'PostgreSQL'],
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
      'Personal productivity application for to-do list and task management, time and weather information via Open-Meteo API, local task storage using Hive, Riverpod state management, local notifications for reminders, and automated APK builds with GitHub Actions.',
    role: 'Developer',
    tech: ['Flutter', 'Dart', 'Riverpod', 'Hive', 'Open-Meteo API', 'GitHub Actions'],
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
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={70 + index * 65} className="reveal-card-wrap">
              <article
                className={project.featured ? 'project-card project-card--featured' : 'project-card'}
              >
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
