import { ArrowRight, Mail } from 'lucide-react'
import IDCard from './IDCard'

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-grid">
        <div className="hero-copy hero-animate hero-animate-delay-1">
          <div className="availability"><span /> Open for IT internships &amp; entry-level roles</div>
          <p className="hero-eyebrow">HELLO, I'M</p>
          <h1>Jay Mark<br /><span>Rocero.</span></h1>
          <p className="hero-role">BSIT student · Aspiring Frontend Developer</p>
          <p className="hero-summary">
            I am a fourth-year BSIT student majoring in Service Management at Batangas State
            University. I build frontend interfaces and work on academic and personal software
            projects with React, TypeScript, and Flutter, while also developing skills in IT
            support and software quality assurance.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View projects <ArrowRight size={16} />
            </a>
            <a className="button button-secondary" href="#contact">
              <Mail size={16} /> Contact me
            </a>
          </div>
        </div>
        <div className="hero-card-wrap hero-animate hero-animate-delay-2">
          <IDCard />
        </div>
      </div>
    </section>
  )
}
