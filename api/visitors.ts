import type { IncomingMessage, ServerResponse } from 'node:http'

const VISITOR_KEY = 'portfolio:pageviews'

function getKvConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null
  return { url: url.replace(/\/+$/, ''), token }
}

async function callKv(url: string, token: string, command: 'INCR' | 'GET') {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([command, VISITOR_KEY]),
  })
  if (!res.ok) {
    throw new Error(`KV request failed with status ${res.status}`)
  }
  const data = (await res.json()) as { result?: number | string | null }
  const count = Number(data.result ?? 0)
  return Number.isFinite(count) ? count : 0
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')

  const kv = getKvConfig()
  if (!kv) {
    res.statusCode = 200
    res.end(JSON.stringify({ count: null, configured: false, metric: 'page_views' }))
    return
  }

  try {
    const command = req.method === 'POST' ? 'INCR' : 'GET'
    const count = await callKv(kv.url, kv.token, command)
    res.statusCode = 200
    res.end(JSON.stringify({ count, configured: true, metric: 'page_views' }))
  } catch (error) {
    console.error('Page view counter error:', error)
    res.statusCode = 500
    res.end(
      JSON.stringify({
        count: null,
        configured: true,
        metric: 'page_views',
        error: 'Failed to update page view count',
      }),
    )
  }
}
