import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, type TooltipProps,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { AnalyticsData } from '../AnalyticsService'

const formatINR = (v: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0, notation: 'compact' }).format(v)

const COLORS = ['#a78bfa', '#6ee7b7', '#fbbf24', '#f87171', '#60a5fa', '#fb923c', '#e879f9']

const METHOD_ICONS: Record<string, string> = {
  UPI: '📱', CASH: '💵', DEBIT_CARD: '💳',
  CREDIT_CARD: '💳', NET_BANKING: '🏦',
  BANK_TRANSFER: '🔁', DIGITAL_WALLET: '📲',
}

export const PaymentMethodChart: React.FC<{ data: AnalyticsData }> = ({ data }) => {
  const paymentData = Object.entries(data.paymentMethodBreakdown)
    .map(([method, amount]) => ({ method, amount: Number(amount) }))
    .sort((a, b) => b.amount - a.amount)

  const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
    if (active && payload?.length) {
      return (
        <div
          className="p-3 rounded-xl text-xs shadow-2xl"
          style={{ background: 'oklch(0.13 0.025 265)', border: '1px solid oklch(1 0 0 / 10%)' }}
        >
          <p className="font-semibold text-foreground mb-1">
            {METHOD_ICONS[label] ?? ''} {label?.replace(/_/g, ' ')}
          </p>
          <p style={{ color: '#a78bfa' }}>{formatINR(payload[0].value ?? 0)}</p>
        </div>
      )
    }
    return null
  }

  return (
    <Card className="glass">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">By Payment Method</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          {paymentData.length === 0 ? (
            <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
              No payment data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={paymentData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" vertical={false} />
                <XAxis
                  dataKey="method"
                  tick={{ fontSize: 10, fill: 'oklch(0.58 0.04 265)' }}
                  tickFormatter={(v) => v.replace(/_/g, ' ')}
                  angle={-25}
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
                  width={68}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'oklch(1 0 0 / 4%)' }} />
                <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                  {paymentData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
