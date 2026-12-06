import { describe, expect, it } from 'vitest'
import { formatINR } from './format-inr'

describe('formatINR', () => {
  it('uses Indian digit grouping with no paise', () => {
    expect(formatINR(716003)).toBe('₹7,16,003')
    expect(formatINR(1234.56)).toBe('₹1,235')
  })

  it('formats zero and negatives', () => {
    expect(formatINR(0)).toBe('₹0')
    expect(formatINR(-1500)).toBe('-₹1,500')
  })

  it('shortens large values in compact mode', () => {
    expect(formatINR(716003, { compact: true })).toBe('₹7.2L')
    expect(formatINR(15000, { compact: true })).toBe('₹15K')
  })
})
