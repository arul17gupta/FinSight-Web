import { StatCard } from '@/components/shared'
import { formatINR } from '@/utils/helpers/format-inr'
import type { TransactionTotals } from './types'

interface TransactionSummaryProps {
  totals: TransactionTotals
  isFiltered: boolean
}

export const TransactionSummary = ({ totals, isFiltered }: TransactionSummaryProps) => {
  const scope = isFiltered ? ' (filtered)' : ''

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3" data-testid="transaction-summary">
      <StatCard label={`Income${scope}`} value={formatINR(totals.income)} tone="income" />
      <StatCard label={`Expenses${scope}`} value={formatINR(totals.expense)} tone="expense" />
      <StatCard
        label={`Net${scope}`}
        value={formatINR(totals.net)}
        tone={totals.net >= 0 ? 'income' : 'expense'}
      />
    </div>
  )
}
