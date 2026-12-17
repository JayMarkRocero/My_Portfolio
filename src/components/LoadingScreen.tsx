type LoadingScreenProps = {
  exiting?: boolean
}

export default function LoadingScreen({ exiting = false }: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Preparing my portfolio"
      className={`loading-overlay ${exiting ? 'is-exiting' : ''}`}
    >
      <div className="loading-content">
        <div className="mascot-stage" aria-hidden="true">
          <svg
            width="112"
            height="112"
            viewBox="0 0 28 28"
            shapeRendering="crispEdges"
            className="mascot-svg"
          >
            {/* Subtle desk surface */}
            <rect x="2" y="24" width="24" height="2" fill="var(--border)" />

            {/* Developer head & hair */}
            <g className="mascot-head">
              {/* Hair */}
              <rect x="9" y="3" width="10" height="2" fill="var(--foreground)" />
              <rect x="8" y="4" width="12" height="2" fill="var(--foreground)" />
              <rect x="8" y="6" width="2" height="2" fill="var(--foreground)" />
              <rect x="18" y="6" width="2" height="2" fill="var(--foreground)" />

              {/* Face */}
              <rect x="10" y="6" width="8" height="6" fill="var(--card)" />
              <rect x="9" y="12" width="10" height="1" fill="var(--border)" />

              {/* Eyes (blink animation) */}
              <g className="mascot-eyes">
                <rect x="11" y="8" width="2" height="2" fill="var(--accent)" />
                <rect x="15" y="8" width="2" height="2" fill="var(--accent)" />
              </g>

              {/* Subtle smile */}
              <rect x="13" y="11" width="2" height="1" fill="var(--muted-foreground)" />
            </g>

            {/* Shoulders / Hoodie */}
            <rect x="7" y="13" width="14" height="5" fill="var(--primary)" />
            <rect x="6" y="14" width="1" height="4" fill="var(--primary)" />
            <rect x="21" y="14" width="1" height="4" fill="var(--primary)" />

            {/* Typing hands */}
            <rect x="8" y="17" width="3" height="2" fill="var(--card)" className="mascot-hand-left" />
            <rect x="17" y="17" width="3" height="2" fill="var(--card)" className="mascot-hand-right" />

            {/* Laptop */}
            <rect x="7" y="18" width="14" height="6" fill="var(--background-secondary)" />
            <rect x="8" y="19" width="12" height="4" fill="var(--card)" />
            {/* Laptop code/cursor */}
            <rect x="9" y="20" width="4" height="1" fill="var(--accent)" />
            <rect x="9" y="22" width="3" height="1" fill="var(--muted-foreground)" />
            <rect x="13" y="22" width="1" height="1" fill="var(--accent)" className="mascot-cursor" />
            {/* Laptop base */}
            <rect x="5" y="23" width="18" height="1" fill="var(--accent)" />
          </svg>
        </div>

        <p className="loading-label font-mono">
          Preparing my portfolio
          <span className="loading-dots" aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>

        <div className="loading-track" aria-hidden="true">
          <div className="loading-bar" />
        </div>
      </div>

      <style>{`
        .loading-overlay {
          position: fixed;
          inset: 0;
          z-index: 999;
          display: grid;
          place-items: center;
          background: var(--background);
          opacity: 1;
          transition: opacity 0.35s ease, visibility 0.35s ease;
        }
        .loading-overlay.is-exiting {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        .loading-content {
          display: grid;
          justify-items: center;
          gap: 18px;
          padding: 24px;
        }
        .mascot-stage {
          width: 112px;
          height: 112px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          background: var(--card);
          border: 1px solid var(--border);
          box-shadow: var(--card-shadow);
        }
        .mascot-svg {
          width: 84px;
          height: 84px;
        }
        .mascot-head {
          animation: mascot-bob 1.6s ease-in-out infinite;
          transform-origin: center;
        }
        .mascot-eyes {
          animation: mascot-blink 3.2s steps(1, end) infinite;
          transform-origin: 14px 9px;
        }
        .mascot-hand-left {
          animation: mascot-type 0.45s steps(2, end) infinite;
        }
        .mascot-hand-right {
          animation: mascot-type 0.45s steps(2, end) infinite 0.22s;
        }
        .mascot-cursor {
          animation: mascot-cursor-blink 0.8s steps(1, end) infinite;
        }
        .loading-label {
          margin: 0;
          color: var(--muted-foreground);
          font-size: 12px;
          letter-spacing: 0.1em;
        }
        .loading-dots span {
          display: inline-block;
          animation: loading-dot 1.2s infinite;
          opacity: 0.2;
        }
        .loading-dots span:nth-child(2) {
          animation-delay: 0.2s;
        }
        .loading-dots span:nth-child(3) {
          animation-delay: 0.4s;
        }
        .loading-track {
          width: 176px;
          height: 3px;
          border-radius: 999px;
          background: var(--border);
          overflow: hidden;
        }
        .loading-bar {
          width: 45%;
          height: 100%;
          border-radius: 999px;
          background: var(--accent);
          animation: loading-line 1.1s ease-in-out infinite;
        }

        @keyframes mascot-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(0.5px); }
        }
        @keyframes mascot-blink {
          0%, 92%, 100% { opacity: 1; }
          95% { opacity: 0; }
        }
        @keyframes mascot-type {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-1px); }
        }
        @keyframes mascot-cursor-blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        @keyframes loading-dot {
          0%, 20% { opacity: 0.2; }
          50% { opacity: 1; }
          100% { opacity: 0.2; }
        }
        @keyframes loading-line {
          0% { transform: translateX(-110%); }
          100% { transform: translateX(330%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .mascot-head,
          .mascot-eyes,
          .mascot-hand-left,
          .mascot-hand-right,
          .mascot-cursor,
          .loading-dots span,
          .loading-bar {
            animation: none !important;
          }
          .loading-dots span {
            opacity: 1;
          }
          .loading-bar {
            width: 100%;
            transform: none;
          }
        }
      `}</style>
    </div>
  )
}
