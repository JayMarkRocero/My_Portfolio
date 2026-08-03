import { useRef, useState, useEffect, useCallback } from 'react'
import { Mail, User } from 'lucide-react'

// ─── IDCard — Interactive 3D Identity Card with Lanyard ──────────────────────
// Edit the PROFILE object below to update your personal details.
// Replace PHOTO_PLACEHOLDER with a real image URL or local import.

const PROFILE = {
  name: 'Rocero, Jay Mark A.',                      
  title: 'Full-Stack Developer',           
  subtitle: 'BSIT Student · Freelancer',    
  intro: 'Building modern web & mobile apps with clean, purposeful code.',
  status: 'Open for Opportunities',        
  graduation: '2027',
  university: 'Batangas State University',
  school: 'BSU TNEU',   
  location: 'Philippines',
  badgeId: 'DEV-2025-0042',                 // ← fake badge number (fun detail)
  resume: '#',                              // ← link to resume PDF
  contact: '#contact',
  github: 'https://github.com/JayMarkRocero',
  linkedin: 'https://www.linkedin.com/in/jay-mark-rocero-54391137b/',
  email: 'mailto:rocerojaymark31@gmail.com',
}

// ─── IMAGE PATH — FIXED FOR VERCEL ──────────────────────────────────────────
// The image must live inside your project's `public/` folder, e.g.:
//   public/assets/images/prof.jpg
// Reference it with a LEADING SLASH so it resolves from the site root on
// every route/deploy (this was the bug — a relative path without "/" breaks
// on any route that isn't the homepage, and often breaks entirely on Vercel).
// If your image instead lives in `src/assets/...`, delete this line and use
// an import instead:
//   import profPhoto from '../assets/images/prof.jpg'
//   const PHOTO_PLACEHOLDER = profPhoto
const PHOTO_PLACEHOLDER = '/assets/images/prof.jpg'  // leave empty string to show avatar placeholder

// ─── Brand icons as inline SVGs (not in lucide-react's current icon set) ────
function GithubIcon({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 0c-6.63 0-12 5.37-12 12 0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.02 2.89-.02 3.29 0 .32.22.7.83.58 4.76-1.59 8.19-6.09 8.19-11.39 0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function LinkedinIcon({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.28h-3v-4.5c0-1.07-.02-2.45-1.49-2.45-1.5 0-1.73 1.17-1.73 2.38v4.57h-3v-9h2.88v1.23h.04c.4-.76 1.38-1.56 2.85-1.56 3.04 0 3.6 2 3.6 4.59v4.74z" />
    </svg>
  )
}

// ─── Spring physics helpers ──────────────────────────────────────────────────

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

// ─── Lanyard SVG ────────────────────────────────────────────────────────────

function Lanyard({
  cardX,
  cardY,
  tiltX,
  width,
}: {
  cardX: number
  cardY: number
  tiltX: number
  width: number
}) {
  // Anchor fixed at top-center of the hero column
  const anchorX = width / 2
  const anchorY = 0

  // Card attachment point (top center of card)
  const attachX = width / 2 + cardX
  const attachY = cardY - 10

  // Bezier control point — hangs down with gravity, shifts with cardX tilt
  const cpX = anchorX + cardX * 0.3 + tiltX * 0.5
  const cpY = (anchorY + attachY) * 0.65

  const d = `M ${anchorX} ${anchorY} Q ${cpX} ${cpY} ${attachX} ${attachY}`

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      <defs>
        <linearGradient id="lanyardGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(124,58,237,0.9)" />
          <stop offset="60%" stopColor="rgba(124,58,237,0.6)" />
          <stop offset="100%" stopColor="rgba(6,182,212,0.8)" />
        </linearGradient>
        <filter id="lanyardGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Shadow lanyard */}
      <path d={d} fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="7" strokeLinecap="round" />
      {/* Main lanyard */}
      <path d={d} fill="none" stroke="url(#lanyardGrad)" strokeWidth="5" strokeLinecap="round" filter="url(#lanyardGlow)" />
      {/* Highlight stripe */}
      <path d={d} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 8" />

      {/* Clip at top of card */}
      <rect
        x={attachX - 8}
        y={attachY - 4}
        width={16}
        height={12}
        rx={3}
        fill="rgba(167,139,250,0.9)"
        stroke="rgba(124,58,237,0.6)"
        strokeWidth="1"
      />
      <rect
        x={attachX - 4}
        y={attachY + 2}
        width={8}
        height={8}
        rx={1.5}
        fill="rgba(124,58,237,0.5)"
      />

      {/* Anchor clip */}
      <circle cx={anchorX} cy={anchorY} r={6} fill="rgba(167,139,250,0.9)" />
      <circle cx={anchorX} cy={anchorY} r={3} fill="rgba(7,7,15,0.8)" />
    </svg>
  )
}

// ─── The Card itself ─────────────────────────────────────────────────────────

export default function IDCard() {
  const containerRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<number>(0)

  // Tilt state (degrees)
  const tiltRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  // Card position offset for drag
  const dragRef = useRef({
    dragging: false,
    startMouseX: 0,
    startMouseY: 0,
    startCardX: 0,
    startCardY: 0,
    cardX: 0,
    cardY: 0,
    velX: 0,
    velY: 0,
    prevMouseX: 0,
    prevMouseY: 0,
  })
  const [cardOffset, setCardOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)

  // Hover state for holographic shimmer
  const [hovered, setHovered] = useState(false)
  const [shimmerPos, setShimmerPos] = useState({ x: 50, y: 50 })

  const containerWidth = 320

  // Idle float animation while not interacting
  useEffect(() => {
    let t = 0
    let raf = 0
    const idle = () => {
      t += 0.008
      if (!dragRef.current.dragging && !hovered) {
        tiltRef.current.targetX = Math.sin(t * 0.7) * 4
        tiltRef.current.targetY = Math.sin(t) * 5
      }
      raf = requestAnimationFrame(idle)
    }
    raf = requestAnimationFrame(idle)
    return () => cancelAnimationFrame(raf)
  }, [hovered])

  // Spring loop — always running, drives tilt and card position toward targets
  useEffect(() => {
    const loop = () => {
      const tr = tiltRef.current
      tr.x = lerp(tr.x, tr.targetX, 0.1)
      tr.y = lerp(tr.y, tr.targetY, 0.1)
      setTilt({ x: tr.x, y: tr.y })

      const dr = dragRef.current
      if (!dr.dragging) {
        dr.cardX = lerp(dr.cardX, 0, 0.08)
        dr.cardY = lerp(dr.cardY, 0, 0.08)
        setCardOffset({ x: dr.cardX, y: dr.cardY })
      }

      animRef.current = requestAnimationFrame(loop)
    }
    animRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(animRef.current)
  }, [])

  // Mouse move over card → tilt
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width / 2)
    const dy = (e.clientY - cy) / (rect.height / 2)
    tiltRef.current.targetX = -dy * 18
    tiltRef.current.targetY = dx * 18

    const px = ((e.clientX - rect.left) / rect.width) * 100
    const py = ((e.clientY - rect.top) / rect.height) * 100
    setShimmerPos({ x: px, y: py })
  }, [])

  const handleMouseLeave = useCallback(() => {
    tiltRef.current.targetX = 0
    tiltRef.current.targetY = 0
    setHovered(false)
  }, [])

  // Drag handlers
  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    // If the tap/click started on a link (or inside one), don't hijack it
    // with drag/pointer-capture logic — let the browser handle navigation.
    const target = e.target as HTMLElement
    if (target.closest('a')) {
      return
    }

    e.currentTarget.setPointerCapture(e.pointerId)
    const dr = dragRef.current
    dr.dragging = true
    dr.startMouseX = e.clientX
    dr.startMouseY = e.clientY
    dr.startCardX = dr.cardX
    dr.startCardY = dr.cardY
    dr.prevMouseX = e.clientX
    dr.prevMouseY = e.clientY
    setIsDragging(true)
  }, [])

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const dr = dragRef.current
    if (!dr.dragging) return

    dr.velX = e.clientX - dr.prevMouseX
    dr.velY = e.clientY - dr.prevMouseY
    dr.prevMouseX = e.clientX
    dr.prevMouseY = e.clientY

    const newX = dr.startCardX + (e.clientX - dr.startMouseX)
    const newY = dr.startCardY + (e.clientY - dr.startMouseY)
    // Clamp drag range
    dr.cardX = Math.max(-180, Math.min(180, newX))
    dr.cardY = Math.max(-120, Math.min(120, newY))
    setCardOffset({ x: dr.cardX, y: dr.cardY })

    // Tilt based on drag velocity
    tiltRef.current.targetX = -dr.velY * 2
    tiltRef.current.targetY = dr.velX * 2
  }, [])

  const handlePointerUp = useCallback(() => {
    const dr = dragRef.current
    dr.dragging = false
    setIsDragging(false)
    // Let spring bring it back; decay tilt
    tiltRef.current.targetX = 0
    tiltRef.current.targetY = 0
  }, [])

  // Holographic shimmer overlay style
  const shimmer = `
    radial-gradient(
      circle at ${shimmerPos.x}% ${shimmerPos.y}%,
      rgba(167,139,250,0.22) 0%,
      rgba(6,182,212,0.12) 30%,
      rgba(124,58,237,0.06) 60%,
      transparent 70%
    )
  `

  // Dynamic shadow based on tilt
  const shadowX = tilt.y * 1.5
  const shadowY = tilt.x * -1.5
  const shadowBlur = 40 + Math.abs(tilt.x) * 1.5 + Math.abs(tilt.y) * 1.5

  return (
    <div
      ref={containerRef}
      style={{
        width: containerWidth,
        position: 'relative',
        userSelect: 'none',
      }}
    >
      {/* Lanyard — draws from top of container to card */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 90, pointerEvents: 'none' }}>
        <Lanyard
          cardX={cardOffset.x}
          cardY={cardOffset.y}
          tiltX={tilt.y}
          width={containerWidth}
        />
      </div>

      {/* Card wrapper — handles position offset from drag */}
      <div
        style={{
          marginTop: 80,
          transform: `translate(${cardOffset.x}px, ${cardOffset.y}px)`,
          transition: isDragging ? 'none' : 'transform 0.05s linear',
        }}
      >
        {/* Outer glow */}
        <div
          style={{
            position: 'absolute',
            inset: -20,
            borderRadius: 30,
            background: `radial-gradient(ellipse at 50% 50%,
              rgba(124,58,237,${0.2 + Math.abs(tilt.y) * 0.015}) 0%,
              rgba(6,182,212,${0.1 + Math.abs(tilt.x) * 0.01}) 40%,
              transparent 70%)`,
            filter: 'blur(16px)',
            pointerEvents: 'none',
            transition: 'background 0.1s ease',
          }}
        />

        {/* The card */}
        <div
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={handleMouseLeave}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          style={{
            width: containerWidth,
            borderRadius: 20,
            cursor: isDragging ? 'grabbing' : 'grab',
            position: 'relative',
            transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: isDragging ? 'none' : 'transform 0.05s linear',
            transformStyle: 'preserve-3d',
            boxShadow: `
              ${shadowX}px ${shadowY}px ${shadowBlur}px rgba(124,58,237,0.35),
              ${shadowX * 0.5}px ${shadowY * 0.5}px 20px rgba(6,182,212,0.15),
              0 8px 32px rgba(0,0,0,0.6)
            `,
          }}
        >
          {/* Card face */}
          <div
            style={{
              borderRadius: 20,
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'linear-gradient(145deg, rgba(20,12,45,0.97) 0%, rgba(10,8,28,0.98) 100%)',
              position: 'relative',
            }}
          >
            {/* Holographic shimmer overlay */}
            {hovered && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: shimmer,
                  borderRadius: 20,
                  pointerEvents: 'none',
                  zIndex: 10,
                  transition: 'background 0.05s linear',
                  mixBlendMode: 'screen',
                }}
              />
            )}

            {/* Top stripe — holographic band */}
            <div
              style={{
                height: 6,
                background: `linear-gradient(90deg,
                  #7c3aed, #a78bfa, #06b6d4, #7c3aed, #a78bfa)`,
                backgroundSize: '200% 100%',
                animation: 'shimmer 3s linear infinite',
              }}
            />

            {/* Card header */}
            <div
              style={{
                padding: '18px 20px 14px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <p
                  className="font-display"
                  style={{
                    margin: 0,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    color: '#7c3aed',
                  }}
                >
                  {PROFILE.university.toUpperCase()}
                </p>
                <p
                  className="font-mono"
                  style={{ margin: '2px 0 0', fontSize: 9, color: '#8b8baa', letterSpacing: '0.08em' }}
                >
                  STUDENT · DEVELOPER PORTFOLIO
                </p>
              </div>
              {/* Holographic chip */}
              <div
                style={{
                  width: 36,
                  height: 28,
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, #f59e0b, #fbbf24, #d97706)',
                  border: '1px solid rgba(251,191,36,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(245,158,11,0.4)',
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, padding: 4 }}>
                  {[0,1,2,3].map(i => (
                    <div key={i} style={{ width: 6, height: 6, borderRadius: 1, background: 'rgba(180,120,0,0.7)' }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Photo + name section */}
            <div style={{ padding: '20px 20px 16px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              {/* Profile photo placeholder */}
              <div
                style={{
                  flexShrink: 0,
                  width: 76,
                  height: 76,
                  borderRadius: 14,
                  background: PHOTO_PLACEHOLDER
                    ? `url(${PHOTO_PLACEHOLDER}) center/cover`
                    : 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
                  border: '2px solid rgba(124,58,237,0.5)',
                  boxShadow: '0 4px 16px rgba(124,58,237,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {!PHOTO_PLACEHOLDER && (
                  <>
                    <User size={32} strokeWidth={1.75} color="#fff" style={{ position: 'relative', zIndex: 1 }} />
                    {/* Replace photo tip */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'rgba(0,0,0,0.65)',
                        padding: '3px 0',
                        textAlign: 'center',
                        fontSize: 7,
                        color: '#a78bfa',
                        letterSpacing: '0.04em',
                        fontFamily: 'JetBrains Mono, monospace',
                      }}
                    >
                      ADD PHOTO
                    </div>
                  </>
                )}
              </div>

              {/* Name + title */}
              <div style={{ flex: 1 }}>
                <h3
                  className="font-display"
                  style={{
                    margin: '0 0 3px',
                    fontSize: 18,
                    fontWeight: 900,
                    color: '#eeeef5',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                  }}
                >
                  {PROFILE.name}
                </h3>
                <p style={{ margin: '0 0 2px', fontSize: 12, fontWeight: 600, color: '#a78bfa' }}>
                  {PROFILE.title}
                </p>
                <p style={{ margin: '0 0 10px', fontSize: 11, color: '#8b8baa' }}>
                  {PROFILE.subtitle}
                </p>
                {/* Status badge */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '3px 9px',
                    borderRadius: 100,
                    background: 'rgba(134,239,172,0.08)',
                    border: '1px solid rgba(134,239,172,0.25)',
                    fontSize: 9,
                    fontWeight: 700,
                    color: '#86efac',
                    letterSpacing: '0.04em',
                  }}
                >
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      background: '#86efac',
                      boxShadow: '0 0 6px #86efac',
                      display: 'inline-block',
                      flexShrink: 0,
                    }}
                    className="animate-pulse-glow"
                  />
                  {PROFILE.status.toUpperCase()}
                </div>
              </div>
            </div>

            {/* Intro text */}
            <div style={{ padding: '0 20px 14px' }}>
              <p
                style={{
                  margin: 0,
                  fontSize: 11.5,
                  lineHeight: 1.65,
                  color: 'rgba(238,238,245,0.6)',
                  fontStyle: 'italic',
                }}
              >
                "{PROFILE.intro}"
              </p>
            </div>

            {/* Info rows */}
            <div
              style={{
                padding: '12px 20px',
                background: 'rgba(255,255,255,0.02)',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px 16px',
              }}
            >
              {[
                { label: 'GRADUATING', value: PROFILE.graduation },
                { label: 'LOCATION', value: PROFILE.location },
                { label: 'UNIVERSITY', value: PROFILE.school.split(' ').slice(0, 2).join(' ') },
                { label: 'BADGE ID', value: PROFILE.badgeId },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p
                    className="font-mono"
                    style={{ margin: '0 0 2px', fontSize: 8, color: '#8b8baa', letterSpacing: '0.1em' }}
                  >
                    {label}
                  </p>
                  <p
                    className="font-mono"
                    style={{ margin: 0, fontSize: 11, fontWeight: 600, color: '#c4b5fd' }}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div
              style={{
                padding: '12px 20px',
                display: 'flex',
                gap: 8,
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              {[
                { Icon: GithubIcon, href: PROFILE.github, color: '#a78bfa' },
                { Icon: LinkedinIcon, href: PROFILE.linkedin, color: '#06b6d4' },
                { Icon: Mail, href: PROFILE.email, color: '#7c3aed' },
              ].map(({ Icon, href, color }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 7,
                    background: `${color}18`,
                    border: `1px solid ${color}30`,
                    color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    position: 'relative',
                    zIndex: 20,
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background = `${color}35`
                    ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.background = `${color}18`
                    ;(e.currentTarget as HTMLElement).style.transform = ''
                  }}
                >
                  <Icon size={15} strokeWidth={1.75} color={color} />
                </a>
              ))}
            </div>

            {/* CTA buttons */}
            <div style={{ padding: '14px 20px 18px', display: 'flex', gap: 8 }}>
              
              <a href={PROFILE.resume}
                className="btn-shimmer"
                style={{
                  textDecoration: 'none',
                  flex: 1,
                  padding: '9px 0',
                  borderRadius: 9,
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#fff',
                  textAlign: 'center',
                  fontFamily: 'Outfit, sans-serif',
                  letterSpacing: '0.03em',
                  position: 'relative',
                  zIndex: 20,
                }}
              >
                ↓ Resume
              </a>
              
              <a href={PROFILE.contact}
                style={{
                  textDecoration: 'none',
                  flex: 1,
                  padding: '9px 0',
                  borderRadius: 9,
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#a78bfa',
                  textAlign: 'center',
                  background: 'rgba(124,58,237,0.12)',
                  border: '1px solid rgba(124,58,237,0.3)',
                  fontFamily: 'Outfit, sans-serif',
                  letterSpacing: '0.03em',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                  zIndex: 20,
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background = 'rgba(124,58,237,0.25)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background = 'rgba(124,58,237,0.12)'
                }}
              >
                Contact →
              </a>
            </div>

            {/* Bottom barcode decoration */}
            <div
              style={{
                padding: '0 20px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              {/* Barcode */}
              <div style={{ display: 'flex', gap: 1.5 }}>
                {Array.from({ length: 24 }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      width: i % 3 === 0 ? 2 : 1,
                      height: i % 5 === 0 ? 18 : 12,
                      background: 'rgba(167,139,250,0.5)',
                      borderRadius: 0.5,
                    }}
                  />
                ))}
              </div>
              <p
                className="font-mono"
                style={{ margin: 0, fontSize: 8, color: '#8b8baa', letterSpacing: '0.08em' }}
              >
                {PROFILE.badgeId}
              </p>
            </div>
          </div>
        </div>

        {/* Drag hint */}
        <p
          className="font-mono"
          style={{
            textAlign: 'center',
            fontSize: 10,
            color: 'rgba(139,139,170,0.5)',
            margin: '10px 0 0',
            letterSpacing: '0.06em',
            opacity: isDragging ? 0 : 1,
            transition: 'opacity 0.3s ease',
          }}
        >
          grab & drag me
        </p>
      </div>
    </div>
  )
}