import { QueryClient } from '@tanstack/react-query'

/** Leaf module, so hooks and the provider share one client without import cycles. */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})
