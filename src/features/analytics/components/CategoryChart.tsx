import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, type TooltipProps } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { AnalyticsData } from '../AnalyticsService'

const formatINR = (v: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v)

const COLORS = [
  '#a78bfa', '#6ee7b7', '#fbbf24', '#f87171',
  '#60a5fa', '#fb923c', '#e879f9', '#34d399',
]

export const CategoryChart: React.FC<{ data: AnalyticsData }> = ({ data }) => {
  const categoryData = Object.entries(data.categoryBreakdown)
    .map(([category, amount]) => ({
      name: category,
      value: Number(amount),
      count: data.transactionCountByCategory[category] ?? 0,
    }))
    .sort((a, b) => b.value - a.value)

  const CustomTooltip = ({ active, payload }: TooltipProps<number, string>) => {
    if (active && payload?.length) {
      const d = payload[0].payload as { name: string; value: number; count: number }
      return (
        <div
          className="p-3 rounded-xl text-xs shadow-2xl"
          style={{ background: 'oklch(0.13 0.025 265)', border: '1px solid oklch(1 0 0 / 10%)' }}
        >
          <p className="font-semibold text-foreground mb-1">{d.name}</p>
          <p style={{ color: 'oklch(0.72 0.19 165)' }}>Amount: {formatINR(d.value)}</p>
          <p className="text-muted-foreground">{d.count} transactions</p>
        </div>
      )
    }
    return null
  }

  return (
    <Card className="glass">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Spending by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          {categoryData.length === 0 ? (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              No category data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="45%"
                  innerRadius={52}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: 11, paddingTop: 4 }}
                  formatter={(value) => <span style={{ color: 'oklch(0.72 0.04 265)' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
