import { useState } from 'react'
import type { FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { Mail } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import Reveal from './Reveal'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(serviceId, templateId, form, publicKey)
      setStatus('sent')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-padding section-muted">
      <div className="content-shell">
        <Reveal>
          <header className="section-header">
            <p>08 / CONTACT</p>
            <h2>Let's build <span>something together.</span></h2>
          </header>
        </Reveal>
        <Reveal delay={80}>
          <div className="contact-layout">
            <div className="contact-copy">
              <p className="availability"><span /> Open for internships, freelance, and full-time roles</p>
              <p>Have a project, internship opportunity, or an interesting challenge? Send a message and I'll get back to you.</p>
              <div className="contact-links">
                <a href="mailto:rocerojaymark31@gmail.com"><Mail size={17} /><div><small>Email</small><strong>rocerojaymark31@gmail.com</strong></div></a>
                <a href="https://github.com/JayMarkRocero" target="_blank" rel="noreferrer"><SiGithub size={17} /><div><small>GitHub</small><strong>JayMarkRocero</strong></div></a>
                <a href="https://www.linkedin.com/in/jay-mark-rocero-54391137b/" target="_blank" rel="noreferrer"><FaLinkedin size={17} /><div><small>LinkedIn</small><strong>Jay Mark Rocero</strong></div></a>
              </div>
            </div>
            {status === 'sent' ? (
              <div className="contact-form success">
                <h3>Message sent.</h3>
                <p>Thanks for reaching out. I'll respond as soon as possible.</p>
                <button type="button" onClick={() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }) }}>Send another</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>Name<input name="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                  <label>Email<input name="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
                </div>
                <label>Subject
                  <select name="subject" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                    <option value="">Select a subject</option>
                    <option value="freelance">Freelance project</option>
                    <option value="internship">Internship opportunity</option>
                    <option value="full-time">Full-time role</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="other">Other</option>
                  </select>
                </label>
                <label>Message<textarea name="message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
                {status === 'error' && <p className="form-error">The message could not be sent. Please email me directly.</p>}
                <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'}</button>
              </form>
            )}
          </div>
        </Reveal>
        <footer className="site-footer">© 2026 Jay Mark A. Rocero · Built with React & TypeScript</footer>
      </div>
    </section>
  )
}
