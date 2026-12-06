import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'

export type AlertVariant = 'success' | 'error' | 'info'

export interface Alert {
  id: string
  variant: AlertVariant
  title: string
  description?: string
}

interface AlertState {
  alerts: Alert[]
}

const MAX_VISIBLE_ALERTS = 3

const initialState: AlertState = { alerts: [] }

const alertSlice = createSlice({
  name: 'alert',
  initialState,
  reducers: {
    showAlert: {
      reducer(state, action: PayloadAction<Alert>) {
        state.alerts.push(action.payload)
        if (state.alerts.length > MAX_VISIBLE_ALERTS) state.alerts.shift()
      },
      prepare(alert: Omit<Alert, 'id'>) {
        return { payload: { ...alert, id: nanoid() } }
      },
    },
    dismissAlert(state, action: PayloadAction<string>) {
      state.alerts = state.alerts.filter((alert) => alert.id !== action.payload)
    },
  },
})

export const { showAlert, dismissAlert } = alertSlice.actions
export default alertSlice.reducer
