const fullFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const compactFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  notation: 'compact',
  minimumFractionDigits: 0, // without this, INR's default of 2 shows ₹15.0K
  maximumFractionDigits: 1,
})

/** Rupees with Indian digit grouping, e.g. ₹7,16,003. `compact` gives ₹7.2L for chart axes. */
export const formatINR = (amount: number, { compact = false } = {}) =>
  (compact ? compactFormatter : fullFormatter).format(amount)
