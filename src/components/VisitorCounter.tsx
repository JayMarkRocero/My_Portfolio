import { useEffect, useRef, useState } from 'react'
import { Eye } from 'lucide-react'

const SESSION_KEY = 'portfolio-visitor-counted'

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null)
  const requestedRef = useRef(false)

  useEffect(() => {
    if (requestedRef.current) return
    requestedRef.current = true

    const alreadyCounted = Boolean(sessionStorage.getItem(SESSION_KEY))
    const method = alreadyCounted ? 'GET' : 'POST'

    fetch('/api/visitors', { method })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number | null } | null) => {
        if (typeof data?.count === 'number') {
          setCount(data.count)
          if (!alreadyCounted) {
            sessionStorage.setItem(SESSION_KEY, 'true')
          }
        }
      })
      .catch(() => {
        // Ignore network errors in offline/local Vite dev without Vercel serverless
      })
  }, [])

  return (
    <aside className="visitor-counter" aria-label="Portfolio visitor count">
      <Eye size={14} strokeWidth={1.9} aria-hidden="true" />
      <span>
        Visitors: <strong>{count !== null ? count.toLocaleString() : '—'}</strong>
      </span>
    </aside>
  )
}
