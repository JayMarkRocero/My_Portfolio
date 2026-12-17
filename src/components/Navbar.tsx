import { useEffect, useState } from 'react'
import {
  Moon,
  Sun,
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  FolderKanban,
  Shapes,
  BadgeCheck,
  Mail,
} from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'

type NavbarProps = {
  theme: 'light' | 'dark'
  onThemeChange: () => void
}

const links = [
  { label: 'About', href: '#about', icon: UserRound },
  { label: 'Experience', href: '#experience', icon: BriefcaseBusiness },
  { label: 'Education', href: '#education', icon: GraduationCap },
  { label: 'Achievements', href: '#achievements', icon: Trophy },
  { label: 'Projects', href: '#projects', icon: FolderKanban },
  { label: 'Skills', href: '#skills', icon: Shapes },
  { label: 'Certifications', href: '#certifications', icon: BadgeCheck },
  { label: 'Contact', href: '#contact', icon: Mail },
]

export default function Navbar({ theme, onThemeChange }: NavbarProps) {
  const [active, setActive] = useState('#hero')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const targets = ['#hero', ...links.map(({ href }) => href)]
      .map((selector) => document.querySelector(selector))
      .filter(Boolean) as Element[]

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
    )

    targets.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav className="sidebar" aria-label="Primary navigation">
        <a
          className={active === '#hero' ? 'sidebar-mark active' : 'sidebar-mark'}
          href="#hero"
          aria-label="Back to top"
        >
          JM
        </a>
        <div className="sidebar-links">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              className={active === href ? 'nav-item active' : 'nav-item'}
              aria-label={label}
              aria-current={active === href ? 'true' : undefined}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span className="nav-tooltip">{label}</span>
            </a>
          ))}
        </div>
        <div className="sidebar-bottom">
          <a
            className="nav-item"
            href="https://github.com/JayMarkRocero"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <SiGithub size={18} />
            <span className="nav-tooltip">GitHub</span>
          </a>
          <a
            className="nav-item"
            href="https://www.linkedin.com/in/jay-mark-rocero-54391137b/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={18} />
            <span className="nav-tooltip">LinkedIn</span>
          </a>
          <button
            className="nav-item"
            type="button"
            onClick={onThemeChange}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} strokeWidth={1.8} /> : <Moon size={18} strokeWidth={1.8} />}
            <span className="nav-tooltip">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
          </button>
        </div>
      </nav>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <a href="#hero" className="mobile-brand" aria-label="Back to top">
          JM
        </a>
        <div className="mobile-nav-actions">
          <button
            type="button"
            className="mobile-nav-btn mobile-theme-btn"
            onClick={onThemeChange}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
          </button>
          <button
            type="button"
            className="mobile-nav-btn"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
        {mobileOpen && (
          <div className="mobile-menu">
            {links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={active === href ? 'active' : undefined}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                onThemeChange()
                setMobileOpen(false)
              }}
            >
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
        )}
      </nav>
    </>
  )
}
