import { IndianRupee, TrendingDown, TrendingUp, Wallet } from 'lucide-react'
import { StatCard } from '@/components/shared'
import { formatINR } from '@/utils/helpers/format-inr'

export const SummaryCards = ({ data }: { data: Analytics.Overview }) => (
  <div className="grid grid-cols-2 gap-4 lg:grid-cols-4" data-testid="analytics-summary-cards">
    <StatCard
      label="Total income"
      value={formatINR(data.totalIncome)}
      tone="income"
      icon={TrendingUp}
      hint={`${data.totalTransactions} transactions`}
    />
    <StatCard
      label="Total expenses"
      value={formatINR(data.totalExpense)}
      tone="expense"
      icon={TrendingDown}
      hint="All time"
    />
    <StatCard
      label="Net balance"
      value={formatINR(data.netBalance)}
      tone={data.netBalance >= 0 ? 'income' : 'expense'}
      icon={IndianRupee}
      hint={data.netBalance >= 0 ? 'In surplus' : 'In deficit'}
    />
    <StatCard
      label="Spent this month"
      value={formatINR(data.monthlySpending)}
      tone="primary"
      icon={Wallet}
      hint={`Income ${formatINR(data.monthlyIncome)}`}
    />
  </div>
)
