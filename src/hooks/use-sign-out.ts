import { useQueryClient } from '@tanstack/react-query'
import { signedOut } from '@/redux/features/auth.slice'
import { useAppDispatch } from '@/redux/hooks'
import { Routes, type AppRoute } from '@/utils/constants/routes'

/**
 * Signs out and forgets every cached response. The route guard then moves the user to `to`
 * (the sign-in page by default). The guard does the navigating, not this hook, so the two
 * never race to redirect.
 */
export const useSignOut = () => {
  const dispatch = useAppDispatch()
  const queryClient = useQueryClient()

  return (to: AppRoute = Routes.LOGIN) => {
    dispatch(signedOut(to))
    queryClient.clear()
  }
}
