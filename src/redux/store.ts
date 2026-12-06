import { configureStore } from '@reduxjs/toolkit'
import { loadSession, saveSession } from '@/utils/helpers/session-storage'
import alertReducer from './features/alert.slice'
import authReducer from './features/auth.slice'
import transactionFiltersReducer from './features/transaction-filters.slice'

// Client state only. Server data lives in TanStack Query.
export const store = configureStore({
  reducer: {
    alert: alertReducer,
    auth: authReducer,
    transactionFilters: transactionFiltersReducer,
  },
  preloadedState: {
    auth: { session: loadSession(), signOutRedirect: null },
  },
})

// Keep the saved session in step with the store
let lastSession = store.getState().auth.session
store.subscribe(() => {
  const { session } = store.getState().auth
  if (session !== lastSession) {
    lastSession = session
    saveSession(session)
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
