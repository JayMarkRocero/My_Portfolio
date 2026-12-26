import { Mail, MapPin } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'

export default function IDCard() {
  return (
    <article className="identity-card" aria-label="Developer identification card">
      <header className="identity-header">
        <div>
          <p>DEVELOPER CREDENTIAL</p>
          <strong>JMR / 2027</strong>
        </div>
        <span className="identity-status">ACTIVE</span>
      </header>
      <div className="identity-body">
        <div className="identity-photo">
          <img src="/assets/images/prof.jpg" alt="Jay Mark A. Rocero" />
        </div>
        <div className="identity-details">
          <p className="identity-name">Jay Mark A. Rocero</p>
          <p className="identity-title">Aspiring Frontend Developer</p>
          <dl>
            <div><dt>PROGRAM</dt><dd>BSIT · Service Management</dd></div>
            <div><dt>UNIVERSITY</dt><dd>Batangas State University</dd></div>
            <div><dt>GRADUATION</dt><dd>2027</dd></div>
            <div><dt>LOCATION</dt><dd><MapPin size={13} /> Philippines</dd></div>
          </dl>
        </div>
      </div>
      <p className="identity-tagline">"Building useful software, one thoughtful layer at a time."</p>
      <footer className="identity-footer">
        <div className="identity-socials">
          <a href="https://github.com/JayMarkRocero" target="_blank" rel="noreferrer" aria-label="GitHub"><SiGithub size={16} /></a>
          <a href="https://www.linkedin.com/in/jay-mark-rocero-54391137b/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={16} /></a>
          <a href="mailto:rocerojaymark31@gmail.com" aria-label="Email"><Mail size={16} /></a>
        </div>
        <div className="identity-actions">
          <a href="#contact">Contact</a>
        </div>
      </footer>
      <div className="barcode" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
    </article>
  )
}
