import { describe, expect, it } from 'vitest'
import { loginSchema, signupSchema } from './auth-schema'

const firstError = (result: { success: boolean; error?: { issues: { message: string }[] } }) =>
  result.error?.issues[0]?.message

describe('loginSchema', () => {
  it('accepts an email and password, trimming the email', () => {
    const result = loginSchema.safeParse({ email: '  me@example.com ', password: 'x' })
    expect(result.success).toBe(true)
    expect(result.data?.email).toBe('me@example.com')
  })

  it('asks for both fields', () => {
    expect(firstError(loginSchema.safeParse({ email: '', password: 'x' }))).toBe(
      'Email is required',
    )
    expect(firstError(loginSchema.safeParse({ email: 'me@example.com', password: '' }))).toBe(
      'Password is required',
    )
  })

  it('rejects a malformed email', () => {
    expect(firstError(loginSchema.safeParse({ email: 'not-an-email', password: 'x' }))).toBe(
      'Enter a valid email',
    )
  })
})

describe('signupSchema', () => {
  const valid = { name: 'Asha', email: 'asha@example.com', password: 'longenough' }

  it('accepts a complete sign-up', () => {
    expect(signupSchema.safeParse(valid).success).toBe(true)
  })

  it('needs a name', () => {
    expect(firstError(signupSchema.safeParse({ ...valid, name: '   ' }))).toBe('Name is required')
  })

  it('needs 8 to 72 characters of password', () => {
    expect(firstError(signupSchema.safeParse({ ...valid, password: 'short' }))).toBe(
      'Use at least 8 characters',
    )
    expect(firstError(signupSchema.safeParse({ ...valid, password: 'a'.repeat(73) }))).toBe(
      'Use 72 characters or fewer',
    )
  })
})
