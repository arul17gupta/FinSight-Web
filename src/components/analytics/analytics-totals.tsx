import { StatCard } from '@/components/shared'
import { formatINR } from '@/utils/helpers/format-inr'

export const AnalyticsTotals = ({ data }: { data: Analytics.Overview }) => {
  const monthNet = data.monthlyIncome - data.monthlySpending

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3" data-testid="analytics-totals">
      <StatCard
        label="Transactions"
        value={data.totalTransactions.toLocaleString('en-IN')}
        tone="primary"
      />
      <StatCard
        label="Saved this month"
        value={formatINR(monthNet)}
        tone={monthNet >= 0 ? 'income' : 'expense'}
      />
      <StatCard
        label="Spending categories"
        value={String(Object.keys(data.categoryBreakdown).length)}
        tone="warning"
      />
    </div>
  )
}
