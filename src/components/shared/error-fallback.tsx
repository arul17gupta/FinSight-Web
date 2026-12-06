import { isRouteErrorResponse, useRouteError } from 'react-router'
import { RefreshCw, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Routes } from '@/utils/constants/routes'

interface ErrorFallbackProps {
  error: unknown
  resetErrorBoundary?: () => void
}

const describe = (error: unknown) => {
  if (isRouteErrorResponse(error)) return `${error.status} ${error.statusText}`
  if (error instanceof Error) return error.message
  return 'An unexpected error happened.'
}

/** Shown by the page error boundary instead of a blank screen. */
export const ErrorFallback = ({ error, resetErrorBoundary }: ErrorFallbackProps) => (
  <div className="flex min-h-[60vh] items-center justify-center p-6" data-testid="error-fallback">
    <div className="max-w-md space-y-4 text-center">
      <TriangleAlert className="mx-auto h-10 w-10 text-warning" />
      <h2 className="text-lg font-semibold text-foreground">This page hit a problem</h2>
      <p className="text-sm text-muted-foreground">{describe(error)}</p>
      <div className="flex justify-center gap-2">
        {resetErrorBoundary && (
          <Button onClick={resetErrorBoundary} className="gap-2">
            <RefreshCw className="h-4 w-4" /> Try again
          </Button>
        )}
        <Button variant="outline" onClick={() => window.location.assign(Routes.HOME)}>
          Go to dashboard
        </Button>
      </div>
    </div>
  </div>
)

/** Router-level errorElement, for errors outside the page boundary. */
export const RouteErrorFallback = () => <ErrorFallback error={useRouteError()} />
