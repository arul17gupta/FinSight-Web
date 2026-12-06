/** Series colours, picked to read well on the dark background. */
export const CHART_COLORS = [
  '#a78bfa',
  '#6ee7b7',
  '#fbbf24',
  '#f87171',
  '#60a5fa',
  '#fb923c',
  '#e879f9',
  '#34d399',
]

export const TREND_COLORS = {
  income: '#6ee7b7',
  expense: '#fca5a5',
  net: '#a78bfa',
}

const AXIS_COLOR = 'oklch(0.58 0.04 265)'

export const AXIS_TICK = { fontSize: 11, fill: AXIS_COLOR }
export const GRID_STROKE = 'oklch(1 0 0 / 6%)'
export const LEGEND_TEXT_COLOR = 'oklch(0.75 0.02 265)'

export const MONTHS_TO_SHOW = 6

interface HealthTone {
  text: string
  bar: string
}

const GOOD: HealthTone = { text: 'text-income', bar: 'bg-income' }

export const HEALTH_TONES: Record<string, HealthTone> = {
  Excellent: GOOD,
  Good: GOOD,
  Fair: { text: 'text-warning', bar: 'bg-warning' },
  Poor: { text: 'text-expense', bar: 'bg-expense' },
}

export const DEFAULT_HEALTH_TONE: HealthTone = {
  text: 'text-muted-foreground',
  bar: 'bg-muted-foreground',
}
