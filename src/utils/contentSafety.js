// Lightweight heuristic detector for phone numbers accidentally typed into
// public descriptions (spec section 14: "User Safety"). Not exhaustive —
// good enough for a demo; swap for a proper library/regex set in production.
const PHONE_PATTERN = /(?:\+?855[\s.-]?)?0?\d{2,3}[\s.-]?\d{3}[\s.-]?\d{3,4}\b/g

export function hasContactInfo(text = '') {
  const matches = text.match(PHONE_PATTERN) || []
  // Require at least 8 digits total to avoid false-positiving on short numbers
  // like room numbers ("Room 204") or dates.
  return matches.some((m) => m.replace(/\D/g, '').length >= 8)
}

export function maskContactInfo(text = '') {
  return text.replace(PHONE_PATTERN, (m) => (m.replace(/\D/g, '').length >= 8 ? '●●● ●●● ●●●' : m))
}
