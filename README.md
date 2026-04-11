# keypulse-worker

A Cloudflare Worker that acts as a transparent CORS proxy for [KeyPulse](https://github.com/HarshalPatel1972/keypulse).

## What it does

Some AI provider APIs (Mistral, Cohere, Perplexity, ElevenLabs, Together AI) block
browser-direct requests due to CORS policy. This Worker sits between the browser
and those APIs.

**That is the complete list of things it does.**

## What it does NOT do

- Log requests or API keys
- Store anything (no KV, no D1, no database of any kind)
- Modify the request or response content
- Accept URLs outside the hardcoded allowlist
- Cache anything

You can verify all of this by reading `src/index.ts` and `src/allowed.ts` — the
entire logic is under 80 lines.

## Allowed domains

Only these 5 domains can be proxied. Anything else returns HTTP 403:

- `https://api.mistral.ai`
- `https://api.cohere.com`
- `https://api.perplexity.ai`
- `https://api.together.xyz`
- `https://api.elevenlabs.io`

## Self-hosting

```bash
git clone https://github.com/HarshalPatel1972/keypulse-worker
cd keypulse-worker
pnpm install
pnpm run deploy
```

Set the deployed Worker URL as `NEXT_PUBLIC_CF_WORKER_URL` in your KeyPulse Vercel
environment variables.

## API

`POST /proxy`

Request body:

```json
{
  "url": "https://api.mistral.ai/v1/models",
  "method": "GET",
  "headers": {
    "Authorization": "Bearer YOUR_KEY"
  }
}
```

Response: upstream status code + body verbatim.
