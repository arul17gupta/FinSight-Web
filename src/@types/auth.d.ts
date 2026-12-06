/** Shapes of the /api/auth and /api/admin endpoints. */
declare namespace Auth {
  type Role = 'USER' | 'ADMIN' | 'DEMO'

  interface User {
    id: string
    name: string
    email: string
    role: Role
  }

  /** What the signed-in user may do. Components check these, never role names. */
  interface Permissions {
    canEditTransactions: boolean
    canManageUsers: boolean
  }

  interface Session {
    token: string
    /** ISO timestamp */
    expiresAt: string
    user: User
    permissions: Permissions
  }

  interface LoginPayload {
    email: string
    password: string
  }

  interface RegisterPayload {
    name: string
    email: string
    password: string
  }

  interface UserSummary {
    id: string
    name: string
    email: string
    role: Role
    enabled: boolean
    createdAt: string
    transactionCount: number
  }
}
