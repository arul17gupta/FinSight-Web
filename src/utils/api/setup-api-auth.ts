import { showAlert } from '@/redux/features/alert.slice'
import { signedOut } from '@/redux/features/auth.slice'
import { store } from '@/redux/store'
import { configureApiAuth } from './api-client'
import { queryClient } from './query-client'

/** Sends the session token with every request, and signs out when the server rejects it. */
export const setupApiAuth = () =>
  configureApiAuth({
    getToken: () => store.getState().auth.session?.token,
    onUnauthorized: () => {
      if (!store.getState().auth.session) return
      store.dispatch(signedOut())
      queryClient.clear()
      store.dispatch(
        showAlert({
          variant: 'info',
          title: 'Your session ended',
          description: 'Please sign in again.',
        }),
      )
    },
  })
