import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipProps,
} from 'recharts'
import { formatINR } from '@/utils/helpers/format-inr'
import { ChartCard, ChartTooltipBox } from './chart-card'
import { AXIS_TICK, GRID_STROKE, LEGEND_TEXT_COLOR, TREND_COLORS } from './constants'

const TrendTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (!active || !payload?.length) return null
  return (
    <ChartTooltipBox>
      <p className="mb-1 font-semibold text-foreground">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }}>
          {entry.name}: {formatINR(entry.value ?? 0)}
        </p>
      ))}
    </ChartTooltipBox>
  )
}

const compactINR = (value: number) => formatINR(value, { compact: true })

export const MonthlyTrendChart = ({ data }: { data: Analytics.Monthly[] }) => {
  const points = [...data].reverse() // the API sends newest first; draw oldest to newest

  return (
    <ChartCard
      title="Monthly trend"
      isEmpty={points.length === 0}
      emptyText="No monthly data yet"
      testId="analytics-monthly-trend-chart"
    >
      <LineChart data={points}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} />
        <XAxis
          dataKey="month"
          tick={AXIS_TICK}
          angle={-30}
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
          width={72}
        />
        <Tooltip content={<TrendTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
          formatter={(value) => <span style={{ color: LEGEND_TEXT_COLOR }}>{value}</span>}
        />
        <Line
          type="monotone"
          dataKey="totalIncome"
          name="Income"
          stroke={TREND_COLORS.income}
          strokeWidth={2.5}
          dot={{ r: 3, fill: TREND_COLORS.income }}
        />
        <Line
          type="monotone"
          dataKey="totalExpense"
          name="Expenses"
          stroke={TREND_COLORS.expense}
          strokeWidth={2.5}
          dot={{ r: 3, fill: TREND_COLORS.expense }}
        />
        <Line
          type="monotone"
          dataKey="netBalance"
          name="Net"
          stroke={TREND_COLORS.net}
          strokeWidth={2}
          strokeDasharray="4 2"
          dot={{ r: 3, fill: TREND_COLORS.net }}
        />
      </LineChart>
    </ChartCard>
  )
}
