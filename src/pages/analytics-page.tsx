import { useIsFetching, useQueryClient } from '@tanstack/react-query'
import { RefreshCw } from 'lucide-react'
import {
  AnalyticsTotals,
  CategoryChart,
  HealthScoreCard,
  MONTHS_TO_SHOW,
  MonthlyTrendChart,
  PaymentMethodChart,
  SummaryCards,
} from '@/components/analytics'
import { ErrorState, PageHeader, PageSkeleton } from '@/components/shared'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  analyticsKeys,
  useAnalyticsOverviewQuery,
  useInsightsQuery,
  useMonthlyAnalyticsQuery,
} from '@/utils/api/queries/analyticsQueries'

const AnalyticsPage = () => {
  const queryClient = useQueryClient()
  const overview = useAnalyticsOverviewQuery()
  const monthly = useMonthlyAnalyticsQuery(MONTHS_TO_SHOW)
  const insights = useInsightsQuery()
  const isRefreshing = useIsFetching({ queryKey: analyticsKeys.all }) > 0

  const refresh = () => queryClient.invalidateQueries({ queryKey: analyticsKeys.all })

  if (overview.isPending) return <PageSkeleton />

  if (overview.isError) {
    return (
      <div className="mx-auto max-w-5xl p-6">
        <ErrorState
          title="Couldn't load analytics"
          message={overview.error.message}
          onRetry={refresh}
          testId="analytics-error"
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <PageHeader
        title="Analytics"
        description={`Updated ${new Date(overview.dataUpdatedAt).toLocaleTimeString('en-IN')}`}
        testId="analytics-header"
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={refresh}
            disabled={isRefreshing}
            className="gap-2 border-border"
            data-testid="analytics-refresh-btn"
          >
            <RefreshCw className={cn('h-3.5 w-3.5', isRefreshing && 'animate-spin')} />
            Refresh
          </Button>
        }
      />

      <SummaryCards data={overview.data} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <CategoryChart data={overview.data} />
        <PaymentMethodChart data={overview.data} />
      </div>

      <MonthlyTrendChart data={monthly.data ?? []} />

      {insights.data && <HealthScoreCard insights={insights.data} />}

      <AnalyticsTotals data={overview.data} />
    </div>
  )
}

export default AnalyticsPage
