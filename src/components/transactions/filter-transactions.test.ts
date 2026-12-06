import { describe, expect, it } from 'vitest'
import { initialTransactionFilters } from '@/redux/features/transaction-filters.slice'
import {
  filterTransactions,
  hasActiveFilters,
  totalTransactions,
  uniqueCategories,
} from './filter-transactions'

const tx = (overrides: Partial<Transactions.Transaction>): Transactions.Transaction => ({
  id: crypto.randomUUID(),
  description: 'Item',
  amount: 100,
  date: '2026-11-01',
  category: 'Food',
  type: 'EXPENSE',
  paymentMethod: 'UPI',
  ...overrides,
})

const list = [
  tx({ description: 'Salary', amount: 55000, category: 'Income', type: 'INCOME' }),
  tx({ description: 'Swiggy dinner', amount: 450 }),
  tx({ description: 'Uber to office', amount: 230, category: 'Transport' }),
  tx({ description: 'Rent', amount: 15000, category: 'Housing' }),
]

describe('filterTransactions', () => {
  it('returns everything with the default filters', () => {
    expect(filterTransactions(list, initialTransactionFilters)).toHaveLength(4)
  })

  it('searches description and category, ignoring case and spaces', () => {
    const search = (term: string) =>
      filterTransactions(list, { ...initialTransactionFilters, search: term }).map(
        (t) => t.description,
      )
    expect(search('  SWIGGY ')).toEqual(['Swiggy dinner'])
    expect(search('transport')).toEqual(['Uber to office'])
  })

  it('combines the type and category filters', () => {
    const expenses = filterTransactions(list, { ...initialTransactionFilters, type: 'EXPENSE' })
    expect(expenses).toHaveLength(3)

    const housing = filterTransactions(list, {
      ...initialTransactionFilters,
      type: 'EXPENSE',
      category: 'Housing',
    })
    expect(housing.map((t) => t.description)).toEqual(['Rent'])
  })
})

describe('totalTransactions', () => {
  it('adds income and expenses separately and nets them', () => {
    expect(totalTransactions(list)).toEqual({ income: 55000, expense: 15680, net: 39320 })
  })

  it('is all zero for an empty list', () => {
    expect(totalTransactions([])).toEqual({ income: 0, expense: 0, net: 0 })
  })
})

describe('uniqueCategories', () => {
  it('lists each category once, sorted', () => {
    expect(uniqueCategories([...list, tx({ category: 'Food' })])).toEqual([
      'Food',
      'Housing',
      'Income',
      'Transport',
    ])
  })
})

describe('hasActiveFilters', () => {
  it('ignores a search of only spaces', () => {
    expect(hasActiveFilters(initialTransactionFilters)).toBe(false)
    expect(hasActiveFilters({ ...initialTransactionFilters, search: '   ' })).toBe(false)
    expect(hasActiveFilters({ ...initialTransactionFilters, category: 'Food' })).toBe(true)
  })
})
