export default function FloatingOrbs() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {/* Large violet orb — top left */}
      <div
        className="animate-blob"
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-10%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.25) 0%, rgba(124,58,237,0.08) 50%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      {/* Cyan orb — right center */}
      <div
        className="animate-blob"
        style={{
          position: 'absolute',
          top: '30%',
          right: '-5%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.2) 0%, rgba(6,182,212,0.06) 50%, transparent 70%)',
          filter: 'blur(40px)',
          animationDelay: '3s',
          animationDuration: '13s',
        }}
      />
      {/* Small violet orb — bottom center */}
      <div
        className="animate-blob"
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '30%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(167,139,250,0.18) 0%, rgba(167,139,250,0.05) 50%, transparent 70%)',
          filter: 'blur(50px)',
          animationDelay: '6s',
          animationDuration: '11s',
        }}
      />
      {/* Subtle grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      {/* Noise grain texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.03,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />
    </div>
  )
}
