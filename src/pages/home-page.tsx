import { Link } from 'react-router'
import {
  ArrowRight,
  BarChart3,
  CreditCard,
  IndianRupee,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { HealthScoreCard } from '@/components/analytics'
import { ErrorState, StatCard } from '@/components/shared'
import { buttonVariants } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useReadOnly } from '@/hooks/use-read-only'
import { cn } from '@/lib/utils'
import { useAnalyticsOverviewQuery, useInsightsQuery } from '@/utils/api/queries/analyticsQueries'
import { Routes, type AppRoute } from '@/utils/constants/routes'
import { formatINR } from '@/utils/helpers/format-inr'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
  to: AppRoute
  iconClass: string
}

const FEATURES: Feature[] = [
  {
    icon: CreditCard,
    title: 'Transactions',
    description: 'Search and filter every rupee in and out, by category and payment method.',
    to: Routes.TRANSACTIONS,
    iconClass: 'bg-primary/10 text-primary',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'See where the money goes with category, payment method and monthly charts.',
    to: Routes.ANALYTICS,
    iconClass: 'bg-income/10 text-income',
  },
  {
    icon: ShieldCheck,
    title: 'Financial health',
    description: 'A score out of 100 from your savings rate, with tips to improve it.',
    to: Routes.ANALYTICS,
    iconClass: 'bg-warning/10 text-warning',
  },
]

const HomePage = () => {
  const readOnly = useReadOnly()
  const overview = useAnalyticsOverviewQuery()
  const insights = useInsightsQuery()

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <section
        className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/20 to-accent/10 p-8"
        data-testid="home-hero"
      >
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-primary opacity-20 blur-3xl" />
        <div className="relative">
          <div className="mb-3 flex items-center gap-2 text-xs font-medium text-primary">
            <Zap className="h-4 w-4" /> Personal finance, explained
          </div>
          <h1 className="text-gradient mb-2 text-3xl font-bold">Welcome to FinSight</h1>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            Track transactions, understand spending patterns, and make smarter money decisions, all
            in one place.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to={Routes.TRANSACTIONS}
              className={cn(buttonVariants(), 'gap-2')}
              data-testid="home-transactions-link"
            >
              <CreditCard className="h-4 w-4" />
              {readOnly ? 'View transactions' : 'Add a transaction'}
            </Link>
            <Link
              to={Routes.ANALYTICS}
              className={cn(buttonVariants({ variant: 'outline' }), 'gap-2 border-border')}
              data-testid="home-analytics-link"
            >
              <BarChart3 className="h-4 w-4" /> View analytics
            </Link>
          </div>
        </div>
      </section>

      {overview.isError ? (
        <ErrorState
          title="Couldn't load your dashboard"
          message={overview.error.message}
          onRetry={() => overview.refetch()}
          testId="home-error"
        />
      ) : overview.isPending ? (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4" data-testid="home-loading">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-20 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4" data-testid="home-stats">
          <StatCard
            label="Total income"
            value={formatINR(overview.data.totalIncome)}
            tone="income"
            icon={TrendingUp}
          />
          <StatCard
            label="Total expenses"
            value={formatINR(overview.data.totalExpense)}
            tone="expense"
            icon={TrendingDown}
          />
          <StatCard
            label="Net balance"
            value={formatINR(overview.data.netBalance)}
            tone={overview.data.netBalance >= 0 ? 'income' : 'expense'}
            icon={IndianRupee}
          />
          <StatCard
            label="Transactions"
            value={overview.data.totalTransactions.toLocaleString('en-IN')}
            tone="primary"
            icon={CreditCard}
          />
        </div>
      )}

      {insights.isPending && !insights.isError && <Skeleton className="h-64 rounded-xl" />}
      {insights.data && <HealthScoreCard insights={insights.data} variant="compact" />}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, description, to, iconClass }) => (
          <Link
            key={title}
            to={to}
            className="stat-card glass group block rounded-xl p-5"
            data-testid="home-feature-card"
          >
            <div
              className={cn(
                'mb-3 flex h-10 w-10 items-center justify-center rounded-xl',
                iconClass,
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mb-1 text-sm font-semibold text-foreground">{title}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
            <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
              Explore <ArrowRight className="h-3 w-3" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default HomePage
