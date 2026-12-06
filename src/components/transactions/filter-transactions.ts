import type { TransactionTotals } from './types'

export const hasActiveFilters = ({ search, type, category }: Transactions.Filters) =>
  search.trim() !== '' || type !== 'ALL' || category !== 'ALL'

export const filterTransactions = (
  transactions: Transactions.Transaction[],
  { search, type, category }: Transactions.Filters,
) => {
  const query = search.trim().toLowerCase()
  return transactions.filter(
    (tx) =>
      (!query ||
        tx.description.toLowerCase().includes(query) ||
        tx.category.toLowerCase().includes(query)) &&
      (type === 'ALL' || tx.type === type) &&
      (category === 'ALL' || tx.category === category),
  )
}

export const totalTransactions = (transactions: Transactions.Transaction[]): TransactionTotals => {
  let income = 0
  let expense = 0
  for (const tx of transactions) {
    if (tx.type === 'INCOME') income += tx.amount
    else expense += tx.amount
  }
  return { income, expense, net: income - expense }
}

export const uniqueCategories = (transactions: Transactions.Transaction[]) =>
  [...new Set(transactions.map((tx) => tx.category).filter(Boolean))].sort()
