import { useEffect, useRef, useState } from 'react'
import { Eye } from 'lucide-react'

const SESSION_KEY = 'portfolio-pageview-recorded'

type CounterState =
  | { status: 'loading' }
  | { status: 'ready'; count: number }
  | { status: 'unavailable' }

export default function VisitorCounter() {
  const [state, setState] = useState<CounterState>({ status: 'loading' })
  const requestedRef = useRef(false)

  useEffect(() => {
    if (requestedRef.current) return
    requestedRef.current = true

    const alreadyRecorded = Boolean(sessionStorage.getItem(SESSION_KEY))
    const method = alreadyRecorded ? 'GET' : 'POST'

    fetch('/api/visitors', { method })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number | null; configured?: boolean } | null) => {
        if (typeof data?.count === 'number' && Number.isFinite(data.count)) {
          setState({ status: 'ready', count: data.count })
          if (!alreadyRecorded) {
            sessionStorage.setItem(SESSION_KEY, 'true')
          }
        } else {
          setState({ status: 'unavailable' })
        }
      })
      .catch(() => {
        setState({ status: 'unavailable' })
      })
  }, [])

  const displayValue =
    state.status === 'ready'
      ? state.count.toLocaleString()
      : state.status === 'loading'
        ? 'Loading...'
        : 'Currently unavailable'

  return (
    <aside className="visitor-counter" aria-label="Portfolio total page views">
      <Eye size={14} strokeWidth={1.9} aria-hidden="true" />
      <span>
        Page views: <strong>{displayValue}</strong>
      </span>
    </aside>
  )
}
