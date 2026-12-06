import { configureStore } from '@reduxjs/toolkit'
import alertReducer from './features/alert.slice'
import transactionFiltersReducer from './features/transaction-filters.slice'

// Client state only. Server data lives in TanStack Query.
export const store = configureStore({
  reducer: {
    alert: alertReducer,
    transactionFilters: transactionFiltersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
