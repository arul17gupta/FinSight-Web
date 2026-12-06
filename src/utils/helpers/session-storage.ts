const STORAGE_KEY = 'finsight:session'

/** Treat a token as expired a minute early, so a request never goes out with a dying token. */
const EXPIRY_MARGIN_MS = 60_000

const looksLikeSession = (value: unknown): value is Auth.Session => {
  if (typeof value !== 'object' || value === null) return false
  const session = value as Partial<Auth.Session>
  return (
    typeof session.token === 'string' &&
    typeof session.expiresAt === 'string' &&
    typeof session.user?.role === 'string' &&
    typeof session.permissions?.canEditTransactions === 'boolean'
  )
}

export const isSessionValid = (session: Auth.Session | null, now = Date.now()) =>
  session !== null && Date.parse(session.expiresAt) - EXPIRY_MARGIN_MS > now

/**
 * The session lives in localStorage. The web app and API are on different onrender.com
 * subdomains, which browsers treat as different sites, so an httpOnly cookie would be
 * blocked as a third-party cookie. Tokens are short-lived to limit the risk.
 */
export const loadSession = (): Auth.Session | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    return looksLikeSession(parsed) && isSessionValid(parsed) ? parsed : null
  } catch {
    return null // storage blocked or corrupt: start signed out
  }
}

export const saveSession = (session: Auth.Session | null) => {
  try {
    if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // storage blocked (private mode): the session lasts until the tab closes
  }
}
