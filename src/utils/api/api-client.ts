import axios, { isAxiosError } from 'axios'

const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '')

export const API_BASE_URL = rawBaseUrl
  ? rawBaseUrl.endsWith('/api')
    ? rawBaseUrl
    : `${rawBaseUrl}/api`
  : 'http://localhost:8080/api'

/** The one axios instance. Call the typed wrappers in api.utils.ts instead of using it directly. */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 60_000, // free hosting can take up to a minute to wake up
})

interface ApiAuthHooks {
  getToken: () => string | undefined
  /** Called when the server rejects the token we sent (expired or account removed). */
  onUnauthorized: () => void
}

let authHooks: ApiAuthHooks = { getToken: () => undefined, onUnauthorized: () => {} }

/** Wired once at startup (setup-api-auth.ts), so this module doesn't depend on the store. */
export const configureApiAuth = (hooks: ApiAuthHooks) => {
  authHooks = hooks
}

apiClient.interceptors.request.use((config) => {
  const token = authHooks.getToken()
  if (token) config.headers.set('Authorization', `Bearer ${token}`)
  return config
})

apiClient.interceptors.response.use(undefined, (error: unknown) => {
  // A 401 on sign-in itself means a wrong password, not an expired session
  const sentToken = isAxiosError(error) && error.config?.headers?.has('Authorization')
  if (sentToken && error.response?.status === 401) authHooks.onUnauthorized()
  return Promise.reject(error)
})
