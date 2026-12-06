import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { RefreshCw, ServerCrash } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { apiClient } from '@/utils/api/api-client'
import { FinSightLogo } from './finsight-logo'

type Status = 'checking' | 'waking' | 'ready' | 'failed'

const PING_TIMEOUT_MS = 8000
const RETRY_DELAY_MS = 3000
const SHOW_WAKING_AFTER_MS = 1500 // a warm server answers before this, so no flash
const GIVE_UP_AFTER_S = 120
const SHOW_MANUAL_RETRY_AFTER_S = 30
const TYPICAL_WAKE_S = 60

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const pingServer = async (): Promise<boolean> => {
  try {
    await apiClient.get('/health', { timeout: PING_TIMEOUT_MS })
    return true
  } catch {
    return false
  }
}

/**
 * The demo server runs on Render's free plan, which sleeps when idle and takes
 * about a minute to start again. Hold the pages back until /api/health answers,
 * and show progress, a manual retry and a clear failure state meanwhile.
 */
export const ServerWakeGate = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<Status>('checking')
  const [elapsed, setElapsed] = useState(0)
  const [attempt, setAttempt] = useState(0) // bump to restart the wake loop
  const pingNow = useRef<() => void>(() => {})

  useEffect(() => {
    let cancelled = false
    const startedAt = Date.now()
    setStatus('checking')
    setElapsed(0)

    const showWaking = setTimeout(() => {
      if (!cancelled) setStatus((s) => (s === 'checking' ? 'waking' : s))
    }, SHOW_WAKING_AFTER_MS)
    const ticker = setInterval(() => {
      if (!cancelled) setElapsed(Math.floor((Date.now() - startedAt) / 1000))
    }, 1000)

    const loop = async () => {
      while (!cancelled) {
        if (await pingServer()) {
          if (!cancelled) setStatus('ready')
          return
        }
        if ((Date.now() - startedAt) / 1000 >= GIVE_UP_AFTER_S) {
          if (!cancelled) setStatus('failed')
          return
        }
        // wait before the next ping, unless the user asks to check now
        await Promise.race([
          sleep(RETRY_DELAY_MS),
          new Promise<void>((resolve) => {
            pingNow.current = resolve
          }),
        ])
      }
    }
    loop()

    return () => {
      cancelled = true
      clearTimeout(showWaking)
      clearInterval(ticker)
    }
  }, [attempt])

  const retry = useCallback(() => setAttempt((a) => a + 1), [])

  if (status === 'ready') return <>{children}</>
  if (status === 'checking') return null

  const progress = Math.min(elapsed / TYPICAL_WAKE_S, 0.95) * 100

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-6">
      <div className="w-full max-w-md space-y-5 text-center" data-testid="server-wake-panel">
        {status === 'waking' ? (
          <>
            <FinSightLogo className="mx-auto h-14 w-14 animate-pulse" />
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-foreground">Waking up the server…</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                FinSight's demo runs on a free plan that sleeps after 15 minutes without visitors.
                The first visit usually takes about a minute. This page opens by itself when it's
                ready.
              </p>
            </div>
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
              data-testid="server-wake-progress"
            >
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #8B5CF6, #14B8A6)',
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground" data-testid="server-wake-elapsed">
              {elapsed}s{' '}
              {elapsed > TYPICAL_WAKE_S ? '· taking longer than usual, still trying' : ''}
            </p>
            {elapsed >= SHOW_MANUAL_RETRY_AFTER_S && (
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => pingNow.current()}
                data-testid="server-wake-check-now-btn"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Check again now
              </Button>
            )}
          </>
        ) : (
          <>
            <ServerCrash className="mx-auto h-12 w-12 text-muted-foreground" />
            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-foreground">The server didn't respond</h2>
              <p className="text-sm text-muted-foreground">
                It may still be starting, or it may be down. Try again in a moment.
              </p>
            </div>
            <Button onClick={retry} className="gap-2" data-testid="server-wake-retry-btn">
              <RefreshCw className="h-4 w-4" /> Try again
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
