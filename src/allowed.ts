export const ALLOWED_ORIGINS = [
  'https://api.mistral.ai',
  'https://api.cohere.com',
  'https://api.perplexity.ai',
  'https://api.together.xyz',
  'https://api.elevenlabs.io',
] as const

export type AllowedOrigin = (typeof ALLOWED_ORIGINS)[number]

export function isAllowed(url: string): boolean {
  return ALLOWED_ORIGINS.some((origin) => url.startsWith(origin))
}
