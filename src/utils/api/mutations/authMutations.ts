import { useMutation, useQueryClient, type UseMutationOptions } from '@tanstack/react-query'
import { signedIn } from '@/redux/features/auth.slice'
import { useAppDispatch } from '@/redux/hooks'
import { createApi, type ApiError } from '../api.utils'

type Options<TVariables> = Omit<
  UseMutationOptions<Auth.Session, ApiError, TVariables>,
  'mutationFn'
>

/** Drops any cached data from a previous user, then stores the new session. */
const useStartSession = () => {
  const dispatch = useAppDispatch()
  const queryClient = useQueryClient()
  return (session: Auth.Session) => {
    queryClient.clear()
    dispatch(signedIn(session))
  }
}

export const useLogin = (options?: Options<Auth.LoginPayload>) => {
  const startSession = useStartSession()
  return useMutation({
    mutationFn: (payload) => createApi<Auth.Session>('/auth/login', payload),
    ...options,
    onSuccess: (...args) => {
      startSession(args[0])
      return options?.onSuccess?.(...args)
    },
  })
}

export const useRegister = (options?: Options<Auth.RegisterPayload>) => {
  const startSession = useStartSession()
  return useMutation({
    mutationFn: (payload) => createApi<Auth.Session>('/auth/register', payload),
    ...options,
    onSuccess: (...args) => {
      startSession(args[0])
      return options?.onSuccess?.(...args)
    },
  })
}

/** The recruiter button: signs in to the shared read-only demo account. */
export const useDemoLogin = (options?: Options<void>) => {
  const startSession = useStartSession()
  return useMutation({
    mutationFn: () => createApi<Auth.Session>('/auth/demo', {}),
    ...options,
    onSuccess: (...args) => {
      startSession(args[0])
      return options?.onSuccess?.(...args)
    },
  })
}
