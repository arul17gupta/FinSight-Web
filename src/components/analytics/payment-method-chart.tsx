import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipProps,
} from 'recharts'
import { paymentMethodLabel } from '@/utils/constants/finance'
import { formatINR } from '@/utils/helpers/format-inr'
import { ChartCard, ChartTooltipBox } from './chart-card'
import { AXIS_TICK, CHART_COLORS, GRID_STROKE } from './constants'

const MethodTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (!active || !payload?.length) return null
  return (
    <ChartTooltipBox>
      <p className="font-semibold text-foreground">{paymentMethodLabel(String(label))}</p>
      <p className="text-primary">{formatINR(payload[0].value ?? 0)}</p>
    </ChartTooltipBox>
  )
}

const compactINR = (value: number) => formatINR(value, { compact: true })

export const PaymentMethodChart = ({ data }: { data: Analytics.Overview }) => {
  const bars = Object.entries(data.paymentMethodBreakdown)
    .map(([method, amount]) => ({ method, amount: Number(amount) }))
    .sort((a, b) => b.amount - a.amount)

  return (
    <ChartCard
      title="Spending by payment method"
      isEmpty={bars.length === 0}
      emptyText="No spending recorded yet"
      testId="analytics-payment-method-chart"
    >
      <BarChart data={bars} barSize={28}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
        <XAxis
          dataKey="method"
          tick={{ ...AXIS_TICK, fontSize: 10 }}
          tickFormatter={paymentMethodLabel}
          angle={-25}
          textAnchor="end"
          height={48}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={AXIS_TICK}
          tickFormatter={compactINR}
          tickLine={false}
          axisLine={false}
          width={68}
        />
        <Tooltip content={<MethodTooltip />} cursor={{ fill: 'oklch(1 0 0 / 4%)' }} />
        <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
          {bars.map((bar, i) => (
            <Cell key={bar.method} fill={CHART_COLORS[i % CHART_COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ChartCard>
  )
}
