import { useState } from 'react'

// ─── Contact Section ─────────────────────────────────────────────────────────
// Edit: update email, LinkedIn, GitHub URLs and availability text below.

const contactInfo = {
  email: 'yourname@email.com',           // ← update
  linkedin: 'https://linkedin.com/in/yourname', // ← update
  github: 'https://github.com/yourname',        // ← update
  facebook: 'https://facebook.com/yourname',    // ← update (optional)
  availability: 'Open for internships, freelance & full-time roles',
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Replace with your actual form submission logic (EmailJS, Formspree, etc.)
    setTimeout(() => setStatus('sent'), 1500)
  }

  const links = [
    { label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}`, icon: '✉️', color: '#7c3aed' },
    { label: 'LinkedIn', value: 'linkedin.com/in/yourname', href: contactInfo.linkedin, icon: '💼', color: '#06b6d4' },
    { label: 'GitHub', value: 'github.com/yourname', href: contactInfo.github, icon: '🐙', color: '#a78bfa' },
    { label: 'Facebook', value: 'facebook.com/yourname', href: contactInfo.facebook, icon: '📘', color: '#67e8f9' },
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
              {links.map(({ label, value, href, icon, color }) => (
                <a
                  key={label}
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
                  <span style={{ fontSize: 20 }}>{icon}</span>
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
                      placeholder="John Doe"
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
                      placeholder="john@example.com"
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
