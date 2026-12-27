import { STATES } from './data'

// Columns that are safe to show the public. Never add stripe_* or rep_id here.
export const PUBLIC_LISTING_FIELDS = 'id, name, firm, phone, email, website, bio, tags, states, featured, paid_tier, active'

const CODES = new Set(STATES.map((s) => s.code))
const BY_NAME = {
  ...Object.fromEntries(STATES.map((s) => [s.name.toUpperCase(), s.code])),
  'WASHINGTON DC': 'DC', 'WASHINGTON D.C': 'DC', 'D.C': 'DC', 'DISTRICT OF COLUMBIA': 'DC',
}

// "fl, Texas" -> { codes: ['FL', 'TX'], unknown: [] }. Blank or "all" means every state.
// A listing saved with a state the site can't match would be paid for and never shown.
export function normalizeStates(input) {
  const parts = (Array.isArray(input) ? input : String(input || '').split(/[,;\n]+/))
    .map((s) => String(s).trim().toUpperCase().replace(/\.+$/, ''))
    .filter(Boolean)
  if (parts.length === 0 || parts.some((p) => /^ALL( 50)?( STATES)?$/.test(p))) return { codes: ['ALL'], unknown: [] }
  const codes = new Set()
  const unknown = []
  for (const p of parts) {
    if (CODES.has(p)) codes.add(p)
    else if (BY_NAME[p]) codes.add(BY_NAME[p])
    else {
      const words = p.split(/\s+/)
      if (words.length > 1 && words.every((w) => CODES.has(w))) words.forEach((w) => codes.add(w))
      else unknown.push(p)
    }
  }
  return { codes: [...codes], unknown }
}

// Listing text is typed by the firm, so only http(s) links are ever rendered.
export function safeWebsite(url) {
  const raw = String(url || '').trim()
  if (!raw) return null
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`)
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null
  } catch (_) {
    return null
  }
}
