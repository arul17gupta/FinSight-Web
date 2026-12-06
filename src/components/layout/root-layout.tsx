import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { GlobalAlerts, PageSkeleton, ServerWakeGate } from '@/components/shared'

/**
 * Wraps every page, signed in or not. The wake gate comes first so the sign-in and demo
 * buttons never sit waiting on a sleeping server without saying why.
 */
export const RootLayout = () => (
  <>
    <ServerWakeGate>
      <Suspense fallback={<PageSkeleton />}>
        <Outlet />
      </Suspense>
    </ServerWakeGate>
    <GlobalAlerts />
  </>
)
