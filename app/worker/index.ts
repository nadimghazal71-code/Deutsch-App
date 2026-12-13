/**
 * Cloudflare Worker: serves the app's static files and a tiny sync API.
 *
 *   GET  /api/progress  → 200 { rev, progress } | 204 (nothing stored yet)
 *   PUT  /api/progress  { baseRev, progress } → 200 { rev } | 409 { rev, progress } (someone else wrote first)
 *
 * Every request must carry a valid Cloudflare Access JWT; progress is stored per Access e-mail in KV.
 * The token is verified here as well, so the data stays private even if the Access policy were removed.
 */

interface KV {
  get(key: string, type: 'json'): Promise<unknown>
  put(key: string, value: string): Promise<void>
}

interface Env {
  ASSETS: { fetch(req: Request): Promise<Response> }
  PROGRESS: KV
  ACCESS_TEAM_DOMAIN: string // e.g. flat-snowflake-7137.cloudflareaccess.com
  ACCESS_AUD: string // Access application audience tag
  DEV_USER_EMAIL?: string // only set in .dev.vars for `wrangler dev` (never deployed)
}

interface Stored { rev: number; progress: unknown }

const MAX_BYTES = 20 * 1024 * 1024

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })

// ---------------------------------------------------------------- Access JWT verification
type Jwk = JsonWebKey & { kid: string }
let certCache: { keys: Jwk[]; at: number } | null = null

async function accessKeys(team: string): Promise<Jwk[]> {
  if (certCache && Date.now() - certCache.at < 3600_000) return certCache.keys
  const res = await fetch(`https://${team}/cdn-cgi/access/certs`)
  if (!res.ok) throw new Error('could not load Access certs')
  const { keys } = (await res.json()) as { keys: Jwk[] }
  certCache = { keys, at: Date.now() }
  return keys
}

function b64url(s: string): Uint8Array {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4))
  return Uint8Array.from(b, (c) => c.charCodeAt(0))
}

async function verifiedEmail(req: Request, env: Env): Promise<string | null> {
  if (env.DEV_USER_EMAIL) return env.DEV_USER_EMAIL
  const token = req.headers.get('Cf-Access-Jwt-Assertion')
  if (!token) return null
  const [h, p, s] = token.split('.')
  if (!h || !p || !s) return null
  const header = JSON.parse(new TextDecoder().decode(b64url(h))) as { kid: string; alg: string }
  const payload = JSON.parse(new TextDecoder().decode(b64url(p))) as { aud: string | string[]; exp: number; iss: string; email?: string }
  if (header.alg !== 'RS256') return null
  const jwk = (await accessKeys(env.ACCESS_TEAM_DOMAIN)).find((k) => k.kid === header.kid)
  if (!jwk) { certCache = null; return null } // keys rotated: refetch next time
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify'])
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(s), new TextEncoder().encode(`${h}.${p}`))
  const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud]
  if (!ok || !aud.includes(env.ACCESS_AUD) || payload.exp * 1000 < Date.now()) return null
  if (payload.iss !== `https://${env.ACCESS_TEAM_DOMAIN}`) return null
  return payload.email?.toLowerCase() ?? null
}

// ---------------------------------------------------------------- API
async function api(req: Request, env: Env): Promise<Response> {
  const email = await verifiedEmail(req, env)
  if (!email) return json({ error: 'unauthorized' }, 401)
  const key = `progress:${email}`

  if (req.method === 'GET') {
    const cur = (await env.PROGRESS.get(key, 'json')) as Stored | null
    return cur ? json(cur) : new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } })
  }

  if (req.method === 'PUT') {
    const text = await req.text()
    if (text.length > MAX_BYTES) return json({ error: 'too large' }, 413)
    const body = JSON.parse(text) as { baseRev: number; progress: unknown }
    const cur = (await env.PROGRESS.get(key, 'json')) as Stored | null
    const curRev = cur?.rev ?? 0
    if (body.baseRev !== curRev) return json(cur ?? { rev: 0, progress: null }, 409)
    const next: Stored = { rev: curRev + 1, progress: body.progress }
    await env.PROGRESS.put(key, JSON.stringify(next))
    return json({ rev: next.rev })
  }

  return json({ error: 'method not allowed' }, 405)
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url)
    if (url.pathname === '/api/progress') {
      try {
        return await api(req, env)
      } catch (e) {
        return json({ error: String(e) }, 500)
      }
    }
    return env.ASSETS.fetch(req)
  },
}
