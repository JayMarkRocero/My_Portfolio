import type { IncomingMessage, ServerResponse } from 'node:http'
import { createClient } from 'redis'

const VISITOR_KEY = 'portfolio:pageviews'

function buildClient(url: string) {
  return createClient({
    url,
    socket: {
      connectTimeout: 5000,
    },
  })
}

type RedisClient = ReturnType<typeof buildClient>

let cachedClient: RedisClient | null = null

async function getRedisClient(url: string): Promise<RedisClient> {
  if (cachedClient && cachedClient.isOpen) {
    return cachedClient
  }

  const client = buildClient(url)

  client.on('error', (err) => {
    console.error('Redis client error:', err)
  })

  await client.connect()
  cachedClient = client
  return client
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')

  const redisUrl = process.env.REDIS_URL
  if (!redisUrl) {
    res.statusCode = 200
    res.end(
      JSON.stringify({
        count: null,
        configured: false,
        metric: 'page_views',
        reason: 'missing_redis_url',
      }),
    )
    return
  }

  try {
    const client = await getRedisClient(redisUrl)
    const rawCount =
      req.method === 'POST' ? await client.incr(VISITOR_KEY) : Number((await client.get(VISITOR_KEY)) ?? 0)
    const count = Number.isFinite(Number(rawCount)) ? Number(rawCount) : 0

    res.statusCode = 200
    res.end(JSON.stringify({ count, configured: true, metric: 'page_views' }))
  } catch (error) {
    console.error('Page view counter error:', error)
    cachedClient = null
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
