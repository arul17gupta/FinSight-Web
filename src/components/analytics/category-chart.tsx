import { Cell, Legend, Pie, PieChart, Tooltip, type TooltipProps } from 'recharts'
import { formatINR } from '@/utils/helpers/format-inr'
import { ChartCard, ChartTooltipBox } from './chart-card'
import { CHART_COLORS, LEGEND_TEXT_COLOR } from './constants'

interface CategorySlice {
  name: string
  value: number
  count: number
}

const CategoryTooltip = ({ active, payload }: TooltipProps<number, string>) => {
  if (!active || !payload?.length) return null
  const slice = payload[0].payload as CategorySlice
  return (
    <ChartTooltipBox>
      <p className="font-semibold text-foreground">{slice.name}</p>
      <p className="text-income">{formatINR(slice.value)}</p>
      <p className="text-muted-foreground">{slice.count} transactions</p>
    </ChartTooltipBox>
  )
}

export const CategoryChart = ({ data }: { data: Analytics.Overview }) => {
  const slices: CategorySlice[] = Object.entries(data.categoryBreakdown)
    .map(([name, amount]) => ({
      name,
      value: Number(amount),
      count: data.transactionCountByCategory[name] ?? 0,
    }))
    .sort((a, b) => b.value - a.value)

  return (
    <ChartCard
      title="Spending by category"
      isEmpty={slices.length === 0}
      emptyText="No spending recorded yet"
      testId="analytics-category-chart"
    >
      <PieChart>
        <Pie
          data={slices}
          cx="50%"
          cy="45%"
          innerRadius={52}
          outerRadius={85}
          paddingAngle={3}
          dataKey="value"
        >
          {slices.map((slice, i) => (
            <Cell
              key={slice.name}
              fill={CHART_COLORS[i % CHART_COLORS.length]}
              stroke="transparent"
            />
          ))}
        </Pie>
        <Tooltip content={<CategoryTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 11, paddingTop: 4 }}
          formatter={(value) => <span style={{ color: LEGEND_TEXT_COLOR }}>{value}</span>}
        />
      </PieChart>
    </ChartCard>
  )
}
