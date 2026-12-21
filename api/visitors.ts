import type { IncomingMessage, ServerResponse } from 'node:http'

const VISITOR_KEY = 'portfolio:visitors'

function getKvConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null
  return { url: url.replace(/\/+$/, ''), token }
}

async function callKv(url: string, token: string, command: string) {
  const res = await fetch(`${url}/${command}/${encodeURIComponent(VISITOR_KEY)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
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
    res.end(JSON.stringify({ count: null, configured: false }))
    return
  }

  try {
    const command = req.method === 'POST' ? 'incr' : 'get'
    const count = await callKv(kv.url, kv.token, command)
    res.statusCode = 200
    res.end(JSON.stringify({ count, configured: true }))
  } catch (error) {
    console.error('Visitor counter error:', error)
    res.statusCode = 500
    res.end(JSON.stringify({ count: null, configured: true, error: 'Failed to update visitor count' }))
  }
}
