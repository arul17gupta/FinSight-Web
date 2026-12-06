import { describe, expect, it } from 'vitest'
import alertReducer, { dismissAlert, showAlert } from './alert.slice'

describe('alert slice', () => {
  it('adds alerts with an id and removes them by id', () => {
    let state = alertReducer(undefined, showAlert({ variant: 'success', title: 'Saved' }))
    expect(state.alerts).toHaveLength(1)
    const [alert] = state.alerts
    expect(alert.id).toBeTruthy()
    expect(alert.title).toBe('Saved')

    state = alertReducer(state, dismissAlert(alert.id))
    expect(state.alerts).toHaveLength(0)
  })

  it('keeps only the three newest alerts', () => {
    let state = alertReducer(undefined, { type: 'init' })
    for (const title of ['one', 'two', 'three', 'four']) {
      state = alertReducer(state, showAlert({ variant: 'info', title }))
    }
    expect(state.alerts.map((a) => a.title)).toEqual(['two', 'three', 'four'])
  })
})
