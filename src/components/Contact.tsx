import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Mail } from 'lucide-react'

// ─── Contact Section ─────────────────────────────────────────────────────────
// Edit: update email, LinkedIn, GitHub URLs and availability text below.

const contactInfo = {
  email: 'rocerojaymark31@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jay-mark-rocero-54391137b/',
  github: 'https://github.com/JayMarkRocero',
  facebook: 'https://www.facebook.com/jaymark.rocero',
  availability: 'Open for internships, freelance & full-time roles',
}

// ── EmailJS config — get these from your EmailJS dashboard ──
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

// ── Brand icons as inline SVGs (not in lucide-react's current icon set) ──
function LinkedinIcon({ size = 20, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.28h-3v-4.5c0-1.07-.02-2.45-1.49-2.45-1.5 0-1.73 1.17-1.73 2.38v4.57h-3v-9h2.88v1.23h.04c.4-.76 1.38-1.56 2.85-1.56 3.04 0 3.6 2 3.6 4.59v4.74z" />
    </svg>
  )
}

function GithubIcon({ size = 20, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 0c-6.63 0-12 5.37-12 12 0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.02 2.89-.02 3.29 0 .32.22.7.83.58 4.76-1.59 8.19-6.09 8.19-11.39 0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function FacebookIcon({ size = 20, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M22 12c0-5.52-4.48-10-10-10s-10 4.48-10 10c0 4.99 3.66 9.13 8.44 9.88v-6.99h-2.54v-2.89h2.54v-2.2c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99c4.78-.75 8.44-4.89 8.44-9.88z" />
    </svg>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      setStatus('sent')
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  const links = [
    { label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}`, icon: Mail, color: '#7c3aed' },
    { label: 'LinkedIn', value: 'linkedin.com/in/jay-mark-rocero', href: contactInfo.linkedin, icon: LinkedinIcon, color: '#06b6d4' },
    { label: 'GitHub', value: 'github.com/JayMarkRocero', href: contactInfo.github, icon: GithubIcon, color: '#a78bfa' },
    { label: 'Facebook', value: 'facebook.com/jaymark.rocero', href: contactInfo.facebook, icon: FacebookIcon, color: '#67e8f9' },
  ]

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: 10,
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.04)',
    color: '#eeeef5',
    fontSize: 14,
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    boxSizing: 'border-box',
  }

  return (
    <section id="contact" className="section-padding">
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: 52 }}>
          <p className="font-mono" style={{ color: '#06b6d4', fontSize: 13, marginBottom: 12, letterSpacing: '0.1em' }}>
            05 / CONTACT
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
            Let's build
            <br />
            <span className="gradient-text">something together.</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 48, alignItems: 'start' }} className="contact-grid">

          {/* Left: info + links */}
          <div>
            {/* Availability badge */}
            <div
              className="glass"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 16px',
                borderRadius: 100,
                fontSize: 13,
                fontWeight: 500,
                color: '#86efac',
                border: '1px solid rgba(134,239,172,0.2)',
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#86efac',
                  boxShadow: '0 0 8px #86efac',
                  display: 'inline-block',
                }}
                className="animate-pulse-glow"
              />
              {contactInfo.availability}
            </div>

            <p style={{ fontSize: 15, lineHeight: 1.75, color: 'rgba(238,238,245,0.7)', marginBottom: 36, margin: '0 0 36px' }}>
              I'm currently looking for internship opportunities, freelance projects,
              and full-time roles starting 2025. Whether you have a project in mind
              or just want to connect — my inbox is always open.
            </p>

            {/* Contact links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {links.map(({ label, value, href, icon: Icon, color }) => (
                
                <a key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass"
                  style={{
                    textDecoration: 'none',
                    padding: '14px 18px',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    transition: 'all 0.2s ease',
                    borderLeft: `3px solid ${color}30`,
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.borderLeftColor = color
                    el.style.background = 'rgba(255,255,255,0.07)'
                    el.style.transform = 'translateX(4px)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.borderLeftColor = `${color}30`
                    el.style.background = ''
                    el.style.transform = ''
                  }}
                >
                  <Icon size={20} color={color} />
                  <div>
                    <p style={{ margin: 0, fontSize: 11, color: '#8b8baa', letterSpacing: '0.04em' }}>{label}</p>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color }}>
                      {value}
                    </p>
                  </div>
                  <span style={{ marginLeft: 'auto', color: '#8b8baa', fontSize: 12 }}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="glass-strong" style={{ borderRadius: 20, padding: '32px 28px' }}>
            {status === 'sent' ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
                <h3
                  className="font-display gradient-text"
                  style={{ margin: '0 0 12px', fontSize: 24, fontWeight: 800 }}
                >
                  Message Sent!
                </h3>
                <p style={{ color: '#8b8baa', margin: '0 0 24px' }}>
                  Thanks for reaching out. I'll get back to you within 24–48 hours.
                </p>
                <button
                  onClick={() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }) }}
                  className="glass"
                  style={{
                    padding: '10px 24px',
                    borderRadius: 10,
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#eeeef5',
                    cursor: 'pointer',
                  }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3
                  className="font-display"
                  style={{ margin: '0 0 24px', fontSize: 20, fontWeight: 800, color: '#eeeef5' }}
                >
                  Send a Message
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#8b8baa', marginBottom: 6, letterSpacing: '0.04em' }}>
                      YOUR NAME
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Jay"
                      style={inputStyle}
                      onFocus={(e) => ((e.target as HTMLElement).style.borderColor = 'rgba(124,58,237,0.5)')}
                      onBlur={(e) => ((e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)')}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 12, color: '#8b8baa', marginBottom: 6, letterSpacing: '0.04em' }}>
                      EMAIL ADDRESS
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="jay@example.com"
                      style={inputStyle}
                      onFocus={(e) => ((e.target as HTMLElement).style.borderColor = 'rgba(124,58,237,0.5)')}
                      onBlur={(e) => ((e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)')}
                    />
                  </div>
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, color: '#8b8baa', marginBottom: 6, letterSpacing: '0.04em' }}>
                    SUBJECT
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    onFocus={(e) => ((e.target as HTMLElement).style.borderColor = 'rgba(124,58,237,0.5)')}
                    onBlur={(e) => ((e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)')}
                  >
                    <option value="" style={{ background: '#07070f' }}>Select a subject...</option>
                    <option value="freelance" style={{ background: '#07070f' }}>Freelance Project</option>
                    <option value="internship" style={{ background: '#07070f' }}>Internship Opportunity</option>
                    <option value="fulltime" style={{ background: '#07070f' }}>Full-time Role</option>
                    <option value="collaboration" style={{ background: '#07070f' }}>Collaboration</option>
                    <option value="other" style={{ background: '#07070f' }}>Other</option>
                  </select>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontSize: 12, color: '#8b8baa', marginBottom: 6, letterSpacing: '0.04em' }}>
                    MESSAGE
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                    onFocus={(e) => ((e.target as HTMLElement).style.borderColor = 'rgba(124,58,237,0.5)')}
                    onBlur={(e) => ((e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                </div>
                {status === 'error' && (
                  <p style={{ color: '#f87171', fontSize: 13, marginBottom: 14 }}>
                    Something went wrong sending your message. Please try again, or email me directly.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-shimmer"
                  style={{
                    width: '100%',
                    padding: '13px',
                    borderRadius: 10,
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#fff',
                    cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                    opacity: status === 'sending' ? 0.7 : 1,
                    border: 'none',
                    fontFamily: 'Outfit, sans-serif',
                  }}
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          maxWidth: 1100,
          margin: '80px auto 0',
          paddingTop: 40,
          borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <span className="font-display gradient-text" style={{ fontSize: 20, fontWeight: 800 }}>
          &lt;Dev/&gt;
        </span>
        <p style={{ margin: 0, fontSize: 13, color: '#8b8baa' }}>
          © 2025 Your Name · Built with React & Tailwind CSS
        </p>
        <div style={{ display: 'flex', gap: 16 }}>
          {['Privacy', 'Terms'].map((l) => (
            <a key={l} href="#" style={{ textDecoration: 'none', fontSize: 13, color: '#8b8baa' }}>
              {l}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}