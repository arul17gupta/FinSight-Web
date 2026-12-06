import React, { useEffect, useState } from 'react'
import {
  TrendingUp, TrendingDown, CreditCard, BarChart3,
  ArrowRight, Zap, ShieldCheck, IndianRupee,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getOverallAnalytics, getInsights, type AnalyticsData, type InsightsData } from '../features/analytics/AnalyticsService'
import { useAppConfig } from '@/lib/useAppConfig'

type Page = 'home' | 'transactions' | 'analytics'

interface HomePageProps {
  onNavigate: (page: Page) => void
}

const formatINR = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

const HEALTH_COLORS: Record<string, string> = {
  Excellent: 'oklch(0.72 0.19 165)',
  Good: 'oklch(0.72 0.19 165)',
  Fair: 'oklch(0.75 0.20 55)',
  Poor: 'oklch(0.75 0.22 25)',
  'No Data': 'oklch(0.58 0.04 265)',
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [insights, setInsights] = useState<InsightsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const { readOnly } = useAppConfig()

  useEffect(() => {
    Promise.all([getOverallAnalytics(), getInsights()])
      .then(([a, i]) => { setAnalytics(a); setInsights(i) })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  const healthColor = insights ? HEALTH_COLORS[insights.healthStatus] ?? 'oklch(0.58 0.04 265)' : 'oklch(0.58 0.04 265)'
  const scoreWidth = insights ? `${insights.financialHealthScore}%` : '0%'

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">

      {/* ── Hero ───────────────────────────────────────────────── */}
      <div
        className="rounded-2xl p-8 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, oklch(0.65 0.22 280 / 20%), oklch(0.55 0.22 165 / 10%))',
          border: '1px solid oklch(0.65 0.22 280 / 25%)',
        }}
      >
        {/* Decorative glow */}
        <div
          className="absolute -right-16 -top-16 w-64 h-64 rounded-full opacity-20 blur-3xl"
          style={{ background: 'oklch(0.65 0.22 280)' }}
        />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="h-4 w-4" style={{ color: 'oklch(0.75 0.20 280)' }} />
            <span className="text-xs font-medium" style={{ color: 'oklch(0.75 0.20 280)' }}>
              Personal Finance Intelligence
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Welcome to FinSight</h1>
          <p className="text-muted-foreground max-w-lg text-sm leading-relaxed">
            Track transactions, understand spending patterns, and make smarter financial decisions — all in one place.
          </p>
          <div className="flex gap-3 mt-5">
            <Button
              id="hero-add-tx"
              onClick={() => onNavigate('transactions')}
              className="gap-2 text-sm"
              style={{ background: 'oklch(0.65 0.22 280)', color: 'white' }}
            >
              <CreditCard className="h-4 w-4" /> {readOnly ? 'View Transactions' : 'Add Transaction'}
            </Button>
            <Button
              id="hero-analytics"
              variant="outline"
              onClick={() => onNavigate('analytics')}
              className="gap-2 text-sm border-border"
            >
              <BarChart3 className="h-4 w-4" /> View Analytics
            </Button>
          </div>
        </div>
      </div>

      {/* ── Loading / error ────────────────────────────────────── */}
      {loading && (
        <p data-testid="home-loading-text" className="text-sm text-muted-foreground">
          Loading your dashboard…
        </p>
      )}
      {!loading && error && (
        <p data-testid="home-error-text" className="text-sm text-muted-foreground">
          Couldn't reach the server. It may still be waking up; refresh the page in a moment.
        </p>
      )}

      {/* ── Live summary stats ─────────────────────────────────── */}
      {!loading && analytics && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: 'Total Income',
              value: formatINR(analytics.totalIncome),
              icon: TrendingUp,
              color: 'oklch(0.72 0.19 165)',
              bg: 'oklch(0.72 0.19 165 / 10%)',
            },
            {
              label: 'Total Expenses',
              value: formatINR(analytics.totalExpense),
              icon: TrendingDown,
              color: 'oklch(0.75 0.22 25)',
              bg: 'oklch(0.65 0.22 25 / 10%)',
            },
            {
              label: 'Net Balance',
              value: formatINR(analytics.netBalance),
              icon: IndianRupee,
              color: analytics.netBalance >= 0 ? 'oklch(0.72 0.19 165)' : 'oklch(0.75 0.22 25)',
              bg: analytics.netBalance >= 0 ? 'oklch(0.72 0.19 165 / 10%)' : 'oklch(0.65 0.22 25 / 10%)',
            },
            {
              label: 'Transactions',
              value: analytics.totalTransactions.toString(),
              icon: CreditCard,
              color: 'oklch(0.65 0.22 280)',
              bg: 'oklch(0.65 0.22 280 / 10%)',
            },
          ].map((s) => {
            const Icon = s.icon
            return (
              <Card
                key={s.label}
                className="stat-card glass"
                style={{ border: `1px solid ${s.color}25`, background: s.bg }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                    <Icon className="h-4 w-4" style={{ color: s.color }} />
                  </div>
                  <p className="text-lg font-bold" style={{ color: s.color }}>{s.value}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* ── Financial Health Score ─────────────────────────────── */}
      {!loading && insights && (
        <Card className="glass" style={{ border: '1px solid oklch(1 0 0 / 8%)' }}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" style={{ color: healthColor }} />
                <h2 className="text-base font-semibold">Financial Health Score</h2>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold" style={{ color: healthColor }}>
                  {insights.financialHealthScore}<span className="text-sm text-muted-foreground">/100</span>
                </p>
                <p className="text-xs font-medium" style={{ color: healthColor }}>{insights.healthStatus}</p>
              </div>
            </div>

            {/* Score bar */}
            <div className="w-full h-2 rounded-full mb-4" style={{ background: 'oklch(1 0 0 / 8%)' }}>
              <div
                className="h-2 rounded-full transition-all duration-1000"
                style={{ width: scoreWidth, background: `linear-gradient(90deg, ${healthColor}, ${healthColor}99)` }}
              />
            </div>

            {/* Key metrics */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              {[
                { label: 'Savings Rate', value: `${insights.savingsRate.toFixed(1)}%`, color: healthColor },
                { label: 'Top Category', value: insights.topSpendingCategory, color: 'oklch(0.75 0.20 280)' },
                { label: 'Avg Monthly Spend', value: formatINR(insights.averageMonthlyExpense), color: 'oklch(0.75 0.22 25)' },
              ].map(m => (
                <div key={m.label} className="text-center">
                  <p className="text-lg font-bold" style={{ color: m.color }}>{m.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Tips */}
            <div className="space-y-2">
              {insights.spendingTips.slice(0, 3).map((tip, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-xs text-muted-foreground p-2.5 rounded-lg"
                  style={{ background: 'oklch(1 0 0 / 4%)' }}
                >
                  <Zap className="h-3 w-3 flex-shrink-0 mt-0.5" style={{ color: 'oklch(0.75 0.20 55)' }} />
                  {tip}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* ── Feature cards ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            icon: CreditCard,
            title: 'Transaction Management',
            desc: 'Add, edit, and filter all your financial records with ease.',
            color: 'oklch(0.65 0.22 280)',
            page: 'transactions' as Page,
          },
          {
            icon: BarChart3,
            title: 'Analytics Dashboard',
            desc: 'Visualise spending patterns with live charts and insights.',
            color: 'oklch(0.72 0.19 165)',
            page: 'analytics' as Page,
          },
          {
            icon: ShieldCheck,
            title: 'Financial Health',
            desc: 'Get a health score and personalised tips to improve your finances.',
            color: 'oklch(0.75 0.20 55)',
            page: 'analytics' as Page,
          },
        ].map((f) => {
          const Icon = f.icon
          return (
            <Card
              key={f.title}
              className="stat-card glass cursor-pointer group"
              style={{ border: `1px solid ${f.color}20` }}
              onClick={() => onNavigate(f.page)}
            >
              <CardContent className="p-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${f.color}15` }}
                >
                  <Icon className="h-5 w-5" style={{ color: f.color }} />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                <div
                  className="flex items-center gap-1 mt-3 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: f.color }}
                >
                  Explore <ArrowRight className="h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
