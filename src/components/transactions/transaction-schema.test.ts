import { describe, expect, it } from 'vitest'
import { transactionSchema } from './transaction-schema'

const valid = {
  description: 'Swiggy lunch',
  amount: 349,
  date: '2026-11-20',
  category: 'Food',
  type: 'EXPENSE',
  paymentMethod: 'UPI',
}

const errorFor = (input: Record<string, unknown>, field: string) => {
  const result = transactionSchema.safeParse(input)
  if (result.success) return undefined
  return result.error.flatten().fieldErrors[field as keyof typeof valid]?.[0]
}

describe('transactionSchema', () => {
  it('accepts a complete transaction and trims the description', () => {
    const result = transactionSchema.safeParse({ ...valid, description: '  Swiggy lunch  ' })
    expect(result.success).toBe(true)
    expect(result.data?.description).toBe('Swiggy lunch')
  })

  it('requires a description', () => {
    expect(errorFor({ ...valid, description: '   ' }, 'description')).toBe(
      'Description is required',
    )
  })

  it('rejects an empty, zero or huge amount', () => {
    expect(errorFor({ ...valid, amount: Number.NaN }, 'amount')).toBe('Enter an amount')
    expect(errorFor({ ...valid, amount: 0 }, 'amount')).toBe('Amount must be greater than 0')
    expect(errorFor({ ...valid, amount: 20_000_000 }, 'amount')).toBe('That amount looks too large')
  })

  it('rejects future dates', () => {
    expect(errorFor({ ...valid, date: '2999-01-01' }, 'date')).toBe(
      "The date can't be in the future",
    )
  })

  it('only allows known categories, types and payment methods', () => {
    expect(errorFor({ ...valid, category: '' }, 'category')).toBe('Pick a category')
    expect(errorFor({ ...valid, category: 'Crypto' }, 'category')).toBe('Pick a category')
    expect(errorFor({ ...valid, type: 'TRANSFER' }, 'type')).toBeDefined()
    expect(errorFor({ ...valid, paymentMethod: 'CHEQUE' }, 'paymentMethod')).toBeDefined()
  })
})
