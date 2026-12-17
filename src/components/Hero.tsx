import { ArrowRight, Mail } from 'lucide-react'
import IDCard from './IDCard'

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-grid">
        <div className="hero-copy hero-animate hero-animate-delay-1">
          <div className="availability"><span /> Open for opportunities</div>
          <p className="hero-eyebrow">HELLO, I'M</p>
          <h1>Jay Mark<br /><span>Rocero.</span></h1>
          <p className="hero-role">BSIT student · Full-stack developer</p>
          <p className="hero-summary">
            I design and build thoughtful web and mobile experiences, from polished interfaces
            to practical backend systems. Currently focused on React, TypeScript, and real-world
            software for real people.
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
