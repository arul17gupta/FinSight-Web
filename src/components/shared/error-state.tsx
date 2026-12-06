import { AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ErrorStateProps {
  title?: string
  message: string
  onRetry?: () => void
  testId?: string
}

export const ErrorState = ({
  title = 'Something went wrong',
  message,
  onRetry,
  testId,
}: ErrorStateProps) => (
  <div
    role="alert"
    className="flex items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-4"
    data-testid={testId}
  >
    <AlertCircle className="h-5 w-5 flex-shrink-0 text-destructive" />
    <div className="flex-1">
      <p className="text-sm font-medium text-destructive">{title}</p>
      <p className="text-xs text-muted-foreground">{message}</p>
    </div>
    {onRetry && (
      <Button size="sm" variant="outline" className="gap-2" onClick={onRetry}>
        <RefreshCw className="h-3.5 w-3.5" /> Retry
      </Button>
    )}
  </div>
)
