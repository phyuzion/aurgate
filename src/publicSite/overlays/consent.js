const consentKey = 'aurgate.public.cookies.v1'
const legacyKey = 'aurgate.public.analytics'
export const allChoices = (value) => ({ functionality: value, analytics: value, marketing: value })

export function readConsent() {
  try {
    const stored = JSON.parse(localStorage.getItem(consentKey))
    if (stored && Object.keys(allChoices(false)).every((key) => typeof stored[key] === 'boolean'))
      return stored
    const legacy = localStorage.getItem(legacyKey)
    if (legacy === 'false' || legacy === 'true') return { ...allChoices(false), analytics: legacy === 'true' }
  } catch {
    /* Preference storage can be unavailable in private browsing. */
  }
  return null
}
export function storeConsent(value) {
  localStorage.setItem(consentKey, JSON.stringify(value))
  localStorage.setItem(legacyKey, String(value.analytics))
}
