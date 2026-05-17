import React from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, type TooltipProps,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { type MonthlyAnalytics } from '../AnalyticsService'

interface MonthlyTrendChartProps {
  data: MonthlyAnalytics[]
}

const formatINR = (v: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0, notation: 'compact' }).format(v)

const COLORS = { income: '#6ee7b7', expense: '#fca5a5', net: '#a78bfa' }

export const MonthlyTrendChart: React.FC<MonthlyTrendChartProps> = ({ data }) => {
  const chartData = [...data].reverse() // oldest → newest left to right

  const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
      return (
        <div
          className="p-3 rounded-xl text-xs space-y-1 shadow-2xl"
          style={{ background: 'oklch(0.13 0.025 265)', border: '1px solid oklch(1 0 0 / 10%)' }}
        >
          <p className="font-semibold text-foreground mb-2">{label}</p>
          {payload.map((entry, i) => (
            <p key={i} style={{ color: entry.color }}>
              {entry.name}: {formatINR(entry.value ?? 0)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <Card className="glass">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Monthly Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          {chartData.length === 0 ? (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              No trend data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: 'oklch(0.58 0.04 265)' }}
                  angle={-30}
                  textAnchor="end"
                  height={48}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: 'oklch(0.58 0.04 265)' }}
                  tickFormatter={formatINR}
                  tickLine={false}
                  axisLine={false}
                  width={72}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                  formatter={(value) => <span style={{ color: 'oklch(0.75 0.02 265)' }}>{value}</span>}
                />
                <Line type="monotone" dataKey="totalIncome" stroke={COLORS.income} strokeWidth={2.5} dot={{ r: 3, fill: COLORS.income }} name="Income" />
                <Line type="monotone" dataKey="totalExpense" stroke={COLORS.expense} strokeWidth={2.5} dot={{ r: 3, fill: COLORS.expense }} name="Expenses" />
                <Line type="monotone" dataKey="netBalance" stroke={COLORS.net} strokeWidth={2} strokeDasharray="4 2" dot={{ r: 3, fill: COLORS.net }} name="Net" />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
