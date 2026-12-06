import { useMutation, useQueryClient, type UseMutationOptions } from '@tanstack/react-query'
import { createApi, deleteApi, updateApi, type ApiError } from '../api.utils'
import { analyticsKeys } from '../queries/analyticsQueries'
import { transactionKeys } from '../queries/transactionQueries'

type Options<TData, TVariables> = Omit<
  UseMutationOptions<TData, ApiError, TVariables>,
  'mutationFn'
>

export interface UpdateTransactionVariables {
  id: string
  payload: Transactions.Payload
}

/** Any write changes both the list and every analytics figure. */
const useInvalidateFinanceData = () => {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: transactionKeys.all }),
      queryClient.invalidateQueries({ queryKey: analyticsKeys.all }),
    ])
}

export const useCreateTransaction = (
  options?: Options<Transactions.Transaction, Transactions.Payload>,
) => {
  const invalidate = useInvalidateFinanceData()
  return useMutation({
    mutationFn: (payload) => createApi<Transactions.Transaction>('/transactions', payload),
    ...options,
    onSuccess: async (...args) => {
      await invalidate()
      return options?.onSuccess?.(...args)
    },
  })
}

export const useUpdateTransaction = (
  options?: Options<Transactions.Transaction, UpdateTransactionVariables>,
) => {
  const invalidate = useInvalidateFinanceData()
  return useMutation({
    mutationFn: ({ id, payload }) =>
      updateApi<Transactions.Transaction>(`/transactions/${id}`, payload),
    ...options,
    onSuccess: async (...args) => {
      await invalidate()
      return options?.onSuccess?.(...args)
    },
  })
}

export const useDeleteTransaction = (options?: Options<void, string>) => {
  const invalidate = useInvalidateFinanceData()
  return useMutation({
    mutationFn: (id) => deleteApi(`/transactions/${id}`),
    ...options,
    onSuccess: async (...args) => {
      await invalidate()
      return options?.onSuccess?.(...args)
    },
  })
}
