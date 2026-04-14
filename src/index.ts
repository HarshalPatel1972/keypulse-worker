import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { isAllowed } from './allowed'

const app = new Hono()

interface ProxyRequest {
  url: string
  method?: string
  headers?: Record<string, string>
  body?: string
}

app.use(
  '*',
  cors({
    origin: '*',
    allowMethods: ['POST', 'OPTIONS'],
    allowHeaders: ['Content-Type'],
  })
)

app.get('/', (c) => c.json({ ok: true, service: 'keypulse-worker' }))

app.post('/proxy', async (c) => {
  const raw = await c.req.raw.clone().text()
  if (raw.length > 5120) {
    return c.json({ error: 'Request too large' }, 413)
  }

  let payload: ProxyRequest

  try {
    payload = await c.req.json<ProxyRequest>()
  } catch {
    return c.json({ error: 'Invalid JSON body' }, 400)
  }

  const { url, method = 'GET', headers = {}, body } = payload

  if (!url || typeof url !== 'string') {
    return c.json({ error: 'Missing url field' }, 400)
  }

  if (!isAllowed(url)) {
    return c.json({ error: 'URL not in allowlist' }, 403)
  }

  if (method !== 'GET') {
    return c.json({ error: 'Only GET method is supported' }, 405)
  }

  const SAFE_HEADERS = ['authorization', 'x-api-key', 'xi-api-key', 'content-type']
  const safeHeaders: Record<string, string> = {}
  for (const [k, v] of Object.entries(headers)) {
    if (SAFE_HEADERS.includes(k.toLowerCase())) {
      safeHeaders[k] = v
    }
  }

  const upstream = await fetch(url, {
    method,
    headers: safeHeaders,
    body: body ?? undefined,
  })

  const responseBody = await upstream.text()

  return new Response(responseBody, {
    status: upstream.status,
    headers: {
      'Content-Type': upstream.headers.get('Content-Type') || 'application/json',
      'X-Upstream-Status': String(upstream.status),
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
      'X-Content-Type-Options': 'nosniff',
    },
  })
})

app.onError((err, c) => {
  console.error('Worker error:', err.message)
  return c.json({ error: 'Internal error' }, 500)
})

export default app
