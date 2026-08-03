import { useEffect, useRef, useState } from 'react'
import IDCard from './IDCard'

// ─── Floating 3D geometric shapes ───────────────────────────────────────────
function FloatingCube({ style }: { style?: React.CSSProperties }) {
  return (
    <div
      style={{
        width: 48,
        height: 48,
        position: 'relative',
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          border: '1.5px solid rgba(124,58,237,0.5)',
          borderRadius: 6,
          background: 'rgba(124,58,237,0.08)',
          backdropFilter: 'blur(4px)',
          transform: 'rotateX(20deg) rotateY(20deg)',
        }}
      />
    </div>
  )
}

function FloatingRing({ size = 56, color = 'rgba(6,182,212,0.5)' }: { size?: number; color?: string }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: `2px solid ${color}`,
        boxShadow: `0 0 16px ${color}`,
      }}
    />
  )
}

// ─── Animated headline words ─────────────────────────────────────────────────
const roles = [
  'Full-Stack Developer',
  'Mobile App Developer',
  'Software Engineer',
  'Problem Solver',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setRoleIndex((i) => (i + 1) % roles.length)
        setVisible(true)
      }, 400)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    setMousePos({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height,
    })
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        padding: '120px 24px 80px',
        overflow: 'hidden',
      }}
    >
      {/* Spotlight that follows cursor */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(600px circle at ${50 + mousePos.x * 30}% ${50 + mousePos.y * 30}%, rgba(124,58,237,0.08) 0%, transparent 60%)`,
          transition: 'background 0.1s ease',
          pointerEvents: 'none',
        }}
      />

      {/* Floating geometric shapes */}
      <div className="animate-float" style={{ position: 'absolute', top: '15%', left: '8%', opacity: 0.7 }}>
        <FloatingCube />
      </div>
      <div className="animate-float-delay" style={{ position: 'absolute', top: '25%', right: '10%', opacity: 0.6 }}>
        <FloatingRing size={64} color="rgba(6,182,212,0.45)" />
      </div>
      <div className="animate-float-slow" style={{ position: 'absolute', bottom: '20%', left: '12%', opacity: 0.5 }}>
        <FloatingRing size={40} color="rgba(167,139,250,0.5)" />
      </div>
      <div className="animate-float" style={{ position: 'absolute', bottom: '30%', right: '8%', opacity: 0.6 }}>
        <FloatingCube style={{ width: 36, height: 36 }} />
      </div>
      {/* Hexagon SVG */}
      <div className="animate-float-delay animate-spin-slow" style={{ position: 'absolute', top: '55%', left: '5%', opacity: 0.4 }}>
        <svg width="48" height="48" viewBox="0 0 48 48">
          <polygon points="24,2 44,14 44,34 24,46 4,34 4,14" fill="none" stroke="rgba(6,182,212,0.6)" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="animate-float-slow" style={{ position: 'absolute', top: '10%', right: '25%', opacity: 0.35 }}>
        <svg width="32" height="32" viewBox="0 0 32 32">
          <polygon points="16,1 31,9 31,23 16,31 1,23 1,9" fill="none" stroke="rgba(124,58,237,0.6)" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Main content */}
      <div
        style={{
          maxWidth: 1100,
          width: '100%',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 64,
          alignItems: 'center',
          transition: 'transform 0.1s ease',
        }}
        className="hero-grid"
      >
        {/* Left: Text content */}
        <div>
          {/* Availability badge */}
          <div
            className="glass animate-fade-up"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 100,
              fontSize: 13,
              fontWeight: 500,
              color: '#86efac',
              border: '1px solid rgba(134,239,172,0.2)',
              marginBottom: 28,
              animationDelay: '0.1s',
              opacity: 0,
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
            Open for Freelance & Opportunities
          </div>

          {/* Headline */}
          <h1
            className="font-display animate-fade-up"
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 900,
              lineHeight: 1.05,
              margin: '0 0 16px',
              letterSpacing: '-0.03em',
              color: '#eeeef5',
              animationDelay: '0.2s',
              opacity: 0,
            }}
          >
            Aspiring
            <br />
            <span className="gradient-text">Full-Stack</span>
            <br />
            Developer
          </h1>

          {/* Animated role */}
          <div
            style={{
              height: 32,
              overflow: 'hidden',
              marginBottom: 24,
            }}
          >
            <p
              className="font-mono animate-fade-up"
              style={{
                fontSize: 15,
                color: '#06b6d4',
                margin: 0,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(-8px)',
                transition: 'all 0.3s ease',
                animationDelay: '0.3s',
              }}
            >
              &gt; {roles[roleIndex]}
            </p>
          </div>

          {/* Summary */}
          <p
            className="animate-fade-up"
            style={{
              fontSize: 16,
              lineHeight: 1.7,
              color: 'rgba(238,238,245,0.65)',
              margin: '0 0 36px',
              maxWidth: 480,
              animationDelay: '0.4s',
              opacity: 0,
            }}
          >
            4th-year BSIT student building modern web & mobile applications.
            Passionate about clean code, great UX, and solving real problems.
            Available for internships, freelance, and full-time roles.
          </p>

          {/* CTA Buttons */}
          <div
            className="animate-fade-up"
            style={{
              display: 'flex',
              gap: 12,
              flexWrap: 'wrap',
              animationDelay: '0.5s',
              opacity: 0,
            }}
          >
            <a
              href="#projects"
              className="btn-shimmer"
              style={{
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 600,
                color: '#fff',
              }}
            >
              View Projects
            </a>
            <a
              href="#about"
              className="glass"
              style={{
                textDecoration: 'none',
                padding: '12px 24px',
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 600,
                color: '#eeeef5',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.background = ''
                ;(e.currentTarget as HTMLElement).style.transform = ''
              }}
            >
              About Me
            </a>
          </div>
        </div>

        {/* Right: Interactive 3D ID Card with lanyard */}
        <div
          className="animate-fade-up"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            paddingTop: 20,
            animationDelay: '0.3s',
            opacity: 0,
          }}
        >
          <IDCard />
        </div>
      </div>

      {/* Scroll hint */}
      <div
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          color: '#8b8baa',
          fontSize: 12,
        }}
      >
        <span>Scroll</span>
        <div
          style={{
            width: 1,
            height: 40,
            background: 'linear-gradient(to bottom, rgba(124,58,237,0.6), transparent)',
            animation: 'float-y 2s ease-in-out infinite',
          }}
        />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  )
}
