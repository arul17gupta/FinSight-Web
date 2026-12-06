import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description?: string
  action?: ReactNode
  testId?: string
}

export const EmptyState = ({ icon: Icon, title, description, action, testId }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center py-16 text-center" data-testid={testId}>
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">
      <Icon className="h-6 w-6 text-primary" />
    </div>
    <p className="text-sm text-foreground">{title}</p>
    {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
)
