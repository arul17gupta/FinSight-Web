import type { ReactElement, ReactNode } from 'react'
import { ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface ChartCardProps {
  title: string
  isEmpty: boolean
  emptyText: string
  children: ReactElement
  testId?: string
}

/** Card with a fixed-height, responsive chart area and an empty state. */
export const ChartCard = ({ title, isEmpty, emptyText, children, testId }: ChartCardProps) => (
  <Card className="glass" data-testid={testId}>
    <CardHeader className="pb-2">
      <CardTitle className="text-base">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="h-64">
        {isEmpty ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            {emptyText}
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            {children}
          </ResponsiveContainer>
        )}
      </div>
    </CardContent>
  </Card>
)

export const ChartTooltipBox = ({ children }: { children: ReactNode }) => (
  <div className="space-y-1 rounded-xl border border-border bg-card p-3 text-xs shadow-2xl">
    {children}
  </div>
)
