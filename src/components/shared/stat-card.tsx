import type { LucideIcon } from 'lucide-react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const statCardVariants = cva('stat-card rounded-xl border p-4 backdrop-blur-xl', {
  variants: {
    tone: {
      income: 'border-income/20 bg-income/10',
      expense: 'border-expense/20 bg-expense/10',
      primary: 'border-primary/20 bg-primary/10',
      warning: 'border-warning/20 bg-warning/10',
      neutral: 'border-border bg-white/[0.04]',
    },
  },
  defaultVariants: { tone: 'neutral' },
})

const valueVariants = cva('text-lg font-bold', {
  variants: {
    tone: {
      income: 'text-income',
      expense: 'text-expense',
      primary: 'text-primary',
      warning: 'text-warning',
      neutral: 'text-foreground',
    },
  },
  defaultVariants: { tone: 'neutral' },
})

export type StatTone = NonNullable<VariantProps<typeof statCardVariants>['tone']>

interface StatCardProps {
  label: string
  value: string
  tone?: StatTone
  icon?: LucideIcon
  hint?: string
  testId?: string
  className?: string
}

export const StatCard = ({
  label,
  value,
  tone = 'neutral',
  icon: Icon,
  hint,
  testId,
  className,
}: StatCardProps) => (
  <div className={cn(statCardVariants({ tone }), className)} data-testid={testId}>
    <div className="mb-2 flex items-center justify-between">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      {Icon && <Icon className={cn('h-4 w-4', valueVariants({ tone }))} />}
    </div>
    <p className={valueVariants({ tone })}>{value}</p>
    {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
  </div>
)
