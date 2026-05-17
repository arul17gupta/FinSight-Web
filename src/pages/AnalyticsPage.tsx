import React, { useState, useEffect } from 'react'
import { RefreshCw, AlertCircle, Zap } from 'lucide-react'
import {
  getOverallAnalytics, getMonthlyAnalytics, getInsights,
  type AnalyticsData, type MonthlyAnalytics, type InsightsData,
} from '../features/analytics/AnalyticsService'
import { SummaryCards } from '../features/analytics/components/SummaryCards'
import { CategoryChart } from '../features/analytics/components/CategoryChart'
import { MonthlyTrendChart } from '../features/analytics/components/MonthlyTrendChart'
import { PaymentMethodChart } from '../features/analytics/components/PaymentMethodChart'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const formatINR = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

const HEALTH_COLORS: Record<string, string> = {
  Excellent: 'oklch(0.72 0.19 165)',
  Good: 'oklch(0.72 0.19 165)',
  Fair: 'oklch(0.75 0.20 55)',
  Poor: 'oklch(0.75 0.22 25)',
  'No Data': 'oklch(0.58 0.04 265)',
}

export const AnalyticsPage: React.FC = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [monthlyData, setMonthlyData] = useState<MonthlyAnalytics[]>([])
  const [insights, setInsights] = useState<InsightsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchAll = async () => {
    try {
      setLoading(true)
      setError(null)
      const [overall, monthly, ins] = await Promise.all([
        getOverallAnalytics(),
        getMonthlyAnalytics(6),
        getInsights(),
      ])
      setAnalyticsData(overall)
      setMonthlyData(monthly)
      setInsights(ins)
      setLastUpdated(new Date())
    } catch {
      setError('Failed to fetch analytics. Make sure the backend server is running on port 8080.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAll() }, [])

  if (loading && !analyticsData) {
    return (
      <div className="flex items-center justify-center h-full min-h-80">
        <div className="flex items-center gap-3 text-muted-foreground">
          <RefreshCw className="h-5 w-5 animate-spin" />
          <span className="text-sm">Loading analytics…</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6 max-w-lg mx-auto mt-16">
        <Card className="glass" style={{ border: '1px solid oklch(0.65 0.22 25 / 30%)' }}>
          <CardContent className="p-6 flex flex-col items-center text-center gap-4">
            <AlertCircle className="h-10 w-10 text-destructive" />
            <div>
              <p className="font-semibold text-foreground">Error Loading Analytics</p>
              <p className="text-sm text-muted-foreground mt-1">{error}</p>
            </div>
            <Button onClick={fetchAll} className="gap-2">
              <RefreshCw className="h-4 w-4" /> Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!analyticsData) return null

  const healthColor = insights ? HEALTH_COLORS[insights.healthStatus] ?? 'oklch(0.58 0.04 265)' : 'oklch(0.58 0.04 265)'

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gradient">Analytics</h1>
          {lastUpdated && (
            <p className="text-xs text-muted-foreground mt-0.5">
              Updated {lastUpdated.toLocaleTimeString('en-IN')}
            </p>
          )}
        </div>
        <Button
          id="refresh-analytics"
          onClick={fetchAll}
          variant="outline"
          size="sm"
          className="gap-2 border-border"
          disabled={loading}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Summary cards */}
      <SummaryCards data={analyticsData} />

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CategoryChart data={analyticsData} />
        <PaymentMethodChart data={analyticsData} />
      </div>

      {/* Monthly trend */}
      <MonthlyTrendChart data={monthlyData} />

      {/* Insights panel */}
      {insights && (
        <Card className="glass" style={{ border: '1px solid oklch(1 0 0 / 8%)' }}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="h-4 w-4" style={{ color: 'oklch(0.75 0.20 55)' }} />
              Financial Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Health score */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Health Score</p>
                <p className="text-xs text-muted-foreground">Based on savings rate & spending patterns</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold" style={{ color: healthColor }}>
                  {insights.financialHealthScore}
                  <span className="text-sm text-muted-foreground font-normal">/100</span>
                </p>
                <p className="text-xs" style={{ color: healthColor }}>{insights.healthStatus}</p>
              </div>
            </div>
            <div className="w-full h-1.5 rounded-full" style={{ background: 'oklch(1 0 0 / 8%)' }}>
              <div
                className="h-1.5 rounded-full transition-all duration-700"
                style={{ width: `${insights.financialHealthScore}%`, background: healthColor }}
              />
            </div>

            {/* Key figures */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Savings Rate', value: `${insights.savingsRate.toFixed(1)}%`, color: healthColor },
                { label: 'Top Category', value: insights.topSpendingCategory, color: 'oklch(0.65 0.22 280)' },
                { label: 'Avg Monthly Spend', value: formatINR(insights.averageMonthlyExpense), color: 'oklch(0.75 0.22 25)' },
                { label: 'Avg Monthly Income', value: formatINR(insights.averageMonthlyIncome), color: 'oklch(0.72 0.19 165)' },
              ].map(m => (
                <div
                  key={m.label}
                  className="rounded-lg p-3 text-center"
                  style={{ background: 'oklch(1 0 0 / 4%)' }}
                >
                  <p className="text-sm font-bold" style={{ color: m.color }}>{m.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Tips */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Spending Tips</p>
              {insights.spendingTips.map((tip, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-xs text-muted-foreground p-2.5 rounded-lg"
                  style={{ background: 'oklch(1 0 0 / 4%)' }}
                >
                  <span className="text-yellow-400 flex-shrink-0 mt-0.5">💡</span>
                  {tip}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Totals footer */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Transactions', value: analyticsData.totalTransactions.toString(), color: 'oklch(0.65 0.22 280)' },
          {
            label: 'Avg per Transaction',
            value: analyticsData.totalTransactions > 0
              ? formatINR(analyticsData.totalExpense / analyticsData.totalTransactions)
              : '₹0',
            color: 'oklch(0.75 0.20 55)',
          },
          { label: 'Categories Used', value: Object.keys(analyticsData.categoryBreakdown).length.toString(), color: 'oklch(0.72 0.19 165)' },
        ].map(s => (
          <Card key={s.label} className="glass" style={{ border: '1px solid oklch(1 0 0 / 8%)' }}>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
