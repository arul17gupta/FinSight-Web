import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: ReactNode
  actions?: ReactNode
  testId?: string
}

export const PageHeader = ({ title, description, actions, testId }: PageHeaderProps) => (
  <div className="flex flex-wrap items-center justify-between gap-3" data-testid={testId}>
    <div>
      <h1 className="text-gradient text-2xl font-bold">{title}</h1>
      {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
    </div>
    {actions && <div className="flex items-center gap-2">{actions}</div>}
  </div>
)
