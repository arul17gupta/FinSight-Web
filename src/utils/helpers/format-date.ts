const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

/**
 * Formats a yyyy-mm-dd date as "5 Dec 2026". Built from the parts in local time, because
 * `new Date('2026-12-05')` is read as UTC midnight and shows the day before west of UTC.
 */
export const formatDate = (isoDate: string) => {
  const [year, month, day] = isoDate.split('-').map(Number)
  if (!year || !month || !day) return isoDate
  return dateFormatter.format(new Date(year, month - 1, day))
}

/** Today's date as yyyy-mm-dd in local time. */
export const todayIso = () => {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}
