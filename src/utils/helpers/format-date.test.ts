import { describe, expect, it } from 'vitest'
import { formatDate, todayIso } from './format-date'

describe('formatDate', () => {
  it('formats an ISO date without shifting the day', () => {
    expect(formatDate('2026-12-05')).toBe('5 Dec 2026')
    expect(formatDate('2026-01-01')).toBe('1 Jan 2026')
  })

  it('returns the input when it is not a date', () => {
    expect(formatDate('not-a-date')).toBe('not-a-date')
  })
})

describe('todayIso', () => {
  it('returns yyyy-mm-dd', () => {
    expect(todayIso()).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})
