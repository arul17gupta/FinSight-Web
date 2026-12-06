import { useMemo } from 'react'
import { useAppSelector } from '@/redux/hooks'
import {
  filterTransactions,
  hasActiveFilters,
  totalTransactions,
  uniqueCategories,
} from '../filter-transactions'

const NO_TRANSACTIONS: Transactions.Transaction[] = []

/** Applies the Redux filters to the loaded list. Memoised because the list can be hundreds of rows. */
export const useFilteredTransactions = (transactions = NO_TRANSACTIONS) => {
  const filters = useAppSelector((state) => state.transactionFilters)

  const filtered = useMemo(() => filterTransactions(transactions, filters), [transactions, filters])
  const totals = useMemo(() => totalTransactions(filtered), [filtered])
  const categories = useMemo(() => uniqueCategories(transactions), [transactions])

  return { filters, filtered, totals, categories, isFiltered: hasActiveFilters(filters) }
}
