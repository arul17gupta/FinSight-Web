import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { getApi } from '../api.utils'

export const transactionKeys = {
  all: ['transactions'] as const,
  list: () => [...transactionKeys.all, 'list'] as const,
}

const byNewestFirst = (a: Transactions.Transaction, b: Transactions.Transaction) =>
  b.date.localeCompare(a.date)

const fetchTransactions = async () => {
  const transactions = await getApi<Transactions.Transaction[]>('/transactions')
  return [...transactions].sort(byNewestFirst)
}

type ListOptions = Omit<UseQueryOptions<Transactions.Transaction[]>, 'queryKey' | 'queryFn'>

export const useTransactionsQuery = (options?: ListOptions) =>
  useQuery({
    queryKey: transactionKeys.list(),
    queryFn: fetchTransactions,
    ...options,
  })
