import { describe, expect, it } from 'vitest'
import { isSessionValid } from '@/utils/helpers/session-storage'
import authReducer, {
  NO_PERMISSIONS,
  selectPermissions,
  selectSignOutRedirect,
  selectUser,
  signedIn,
  signedOut,
} from './auth.slice'

const NOW = Date.parse('2026-06-01T12:00:00Z')

const session = (expiresAt: string): Auth.Session => ({
  token: 'token',
  expiresAt,
  user: { id: '1', name: 'Demo', email: 'demo@finsight.app', role: 'DEMO' },
  permissions: { canEditTransactions: false, canManageUsers: false },
})

describe('auth slice', () => {
  it('stores the session on sign-in and clears it on sign-out', () => {
    const demo = session('2026-06-02T12:00:00Z')
    let state = { auth: authReducer(undefined, signedIn(demo)) }
    expect(selectUser(state)?.role).toBe('DEMO')
    expect(selectPermissions(state).canEditTransactions).toBe(false)

    state = { auth: authReducer(state.auth, signedOut()) }
    expect(selectUser(state)).toBeNull()
    expect(selectPermissions(state)).toEqual(NO_PERMISSIONS)
    expect(selectSignOutRedirect(state)).toBeNull()
  })

  it('remembers where a deliberate sign-out leads, until the next sign-in', () => {
    let state = { auth: authReducer(undefined, signedOut('/signup')) }
    expect(selectSignOutRedirect(state)).toBe('/signup')

    state = { auth: authReducer(state.auth, signedIn(session('2026-06-02T12:00:00Z'))) }
    expect(selectSignOutRedirect(state)).toBeNull()
  })
})

describe('isSessionValid', () => {
  it('rejects no session', () => {
    expect(isSessionValid(null, NOW)).toBe(false)
  })

  it('accepts a session with time left', () => {
    expect(isSessionValid(session('2026-06-01T13:00:00Z'), NOW)).toBe(true)
  })

  it('treats a session as expired a minute early', () => {
    expect(isSessionValid(session('2026-06-01T12:00:30Z'), NOW)).toBe(false)
    expect(isSessionValid(session('2026-06-01T11:00:00Z'), NOW)).toBe(false)
  })
})
