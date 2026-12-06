import { useEffect } from 'react'
import { CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { cva } from 'class-variance-authority'
import { dismissAlert, type Alert } from '@/redux/features/alert.slice'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'

const AUTO_DISMISS_MS = 4000

const alertVariants = cva(
  'pointer-events-auto flex w-80 items-start gap-3 rounded-xl border bg-card p-3 shadow-2xl',
  {
    variants: {
      variant: {
        success: 'border-income/30',
        error: 'border-destructive/40',
        info: 'border-primary/30',
      },
    },
  },
)

const ICONS = {
  success: <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-income" />,
  error: <XCircle className="h-4 w-4 flex-shrink-0 text-destructive" />,
  info: <Info className="h-4 w-4 flex-shrink-0 text-primary" />,
}

const AlertToast = ({ alert }: { alert: Alert }) => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    const timer = setTimeout(() => dispatch(dismissAlert(alert.id)), AUTO_DISMISS_MS)
    return () => clearTimeout(timer)
  }, [alert.id, dispatch])

  return (
    <div
      role="status"
      className={alertVariants({ variant: alert.variant })}
      data-testid="alert-toast"
    >
      {ICONS[alert.variant]}
      <div className="flex-1 text-sm">
        <p className="font-medium text-foreground">{alert.title}</p>
        {alert.description && (
          <p className="mt-0.5 text-xs text-muted-foreground">{alert.description}</p>
        )}
      </div>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => dispatch(dismissAlert(alert.id))}
        className="text-muted-foreground hover:text-foreground"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

/** Renders the Redux alert queue. Mounted once in the app layout. */
export const GlobalAlerts = () => {
  const alerts = useAppSelector((state) => state.alert.alerts)

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-[60] flex flex-col gap-2">
      {alerts.map((alert) => (
        <AlertToast key={alert.id} alert={alert} />
      ))}
    </div>
  )
}
