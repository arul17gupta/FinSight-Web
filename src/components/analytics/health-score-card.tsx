import { Lightbulb, ShieldCheck } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { formatINR } from '@/utils/helpers/format-inr'
import { DEFAULT_HEALTH_TONE, HEALTH_TONES } from './constants'

interface HealthScoreCardProps {
  insights: Analytics.Insights
  /** compact: dashboard teaser with three tips. full: every figure and tip. */
  variant?: 'compact' | 'full'
}

export const HealthScoreCard = ({ insights, variant = 'full' }: HealthScoreCardProps) => {
  const tone = HEALTH_TONES[insights.healthStatus] ?? DEFAULT_HEALTH_TONE
  const isCompact = variant === 'compact'
  const tips = isCompact ? insights.spendingTips.slice(0, 3) : insights.spendingTips

  const metrics = [
    { label: 'Savings rate', value: `${insights.savingsRate.toFixed(1)}%`, className: tone.text },
    { label: 'Top category', value: insights.topSpendingCategory, className: 'text-primary' },
    {
      label: 'Avg monthly spend',
      value: formatINR(insights.averageMonthlyExpense),
      className: 'text-expense',
    },
    ...(isCompact
      ? []
      : [
          {
            label: 'Avg monthly income',
            value: formatINR(insights.averageMonthlyIncome),
            className: 'text-income',
          },
        ]),
  ]

  return (
    <Card className="glass" data-testid="health-score-card">
      <CardContent className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className={cn('h-5 w-5', tone.text)} />
              <h2 className="text-base font-semibold">Financial health score</h2>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Based on your savings rate and spending pattern
            </p>
          </div>
          <div className="text-right">
            <p className={cn('text-2xl font-bold', tone.text)} data-testid="health-score-value">
              {insights.financialHealthScore}
              <span className="text-sm font-normal text-muted-foreground">/100</span>
            </p>
            <p className={cn('text-xs font-medium', tone.text)}>{insights.healthStatus}</p>
          </div>
        </div>

        <div
          className="h-2 w-full rounded-full bg-white/[0.08]"
          role="progressbar"
          aria-label="Financial health score"
          aria-valuenow={insights.financialHealthScore}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={cn('h-2 rounded-full transition-all duration-700', tone.bar)}
            style={{ width: `${insights.financialHealthScore}%` }}
          />
        </div>

        <div className={cn('grid gap-3', isCompact ? 'grid-cols-3' : 'grid-cols-2 md:grid-cols-4')}>
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-lg bg-white/[0.04] p-3 text-center">
              <p className={cn('text-sm font-bold', metric.className)}>{metric.value}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </div>

        {tips.length > 0 && (
          <div className="space-y-2">
            {!isCompact && (
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Tips
              </p>
            )}
            {tips.map((tip) => (
              <div
                key={tip}
                className="flex items-start gap-2 rounded-lg bg-white/[0.04] p-2.5 text-xs text-muted-foreground"
              >
                <Lightbulb className="mt-0.5 h-3 w-3 flex-shrink-0 text-warning" />
                {tip}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
