import React from 'react'
import { TrendingUp, TrendingDown, IndianRupee, Wallet } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import type { AnalyticsData } from '../AnalyticsService'

interface SummaryCardsProps {
  data: AnalyticsData
}

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

export const SummaryCards: React.FC<SummaryCardsProps> = ({ data }) => {
  const cards = [
    {
      title: 'Total Income',
      value: formatINR(data.totalIncome),
      icon: TrendingUp,
      color: 'oklch(0.72 0.19 165)',
      bg: 'oklch(0.72 0.19 165 / 10%)',
      border: 'oklch(0.72 0.19 165 / 20%)',
      sub: `${data.totalTransactions} transactions`,
    },
    {
      title: 'Total Expenses',
      value: formatINR(data.totalExpense),
      icon: TrendingDown,
      color: 'oklch(0.75 0.22 25)',
      bg: 'oklch(0.65 0.22 25 / 10%)',
      border: 'oklch(0.65 0.22 25 / 20%)',
      sub: 'All time spend',
    },
    {
      title: 'Net Balance',
      value: formatINR(data.netBalance),
      icon: IndianRupee,
      color: data.netBalance >= 0 ? 'oklch(0.72 0.19 165)' : 'oklch(0.75 0.22 25)',
      bg: data.netBalance >= 0 ? 'oklch(0.72 0.19 165 / 10%)' : 'oklch(0.65 0.22 25 / 10%)',
      border: data.netBalance >= 0 ? 'oklch(0.72 0.19 165 / 20%)' : 'oklch(0.65 0.22 25 / 20%)',
      sub: data.netBalance >= 0 ? 'In surplus ✓' : 'In deficit ⚠',
    },
    {
      title: 'This Month',
      value: formatINR(data.monthlySpending),
      icon: Wallet,
      color: 'oklch(0.65 0.22 280)',
      bg: 'oklch(0.65 0.22 280 / 10%)',
      border: 'oklch(0.65 0.22 280 / 20%)',
      sub: `Income: ${formatINR(data.monthlyIncome)}`,
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card
            key={card.title}
            className="stat-card glass"
            style={{ border: `1px solid ${card.border}`, background: card.bg }}
          >
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-medium text-muted-foreground">{card.title}</p>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${card.color}20` }}
                >
                  <Icon className="h-4 w-4" style={{ color: card.color }} />
                </div>
              </div>
              <p className="text-xl font-bold" style={{ color: card.color }}>{card.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{card.sub}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
