import { Suspense, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { ErrorBoundary } from 'react-error-boundary'
import { Github, Menu, X } from 'lucide-react'
import { ErrorFallback, FinSightLogo, PageSkeleton } from '@/components/shared'
import { NAV_ITEMS, SOURCE_URL } from './constants'
import { DemoBanner } from './demo-banner'
import { SidebarNav } from './sidebar-nav'
import { UserMenu } from './user-menu'

const Brand = () => (
  <div className="flex items-center gap-2.5">
    <FinSightLogo className="h-8 w-8 flex-shrink-0" />
    <div>
      <p className="text-sm leading-tight font-bold text-foreground">FinSight</p>
      <p className="text-xs text-muted-foreground">Personal finance</p>
    </div>
  </div>
)

export const AppLayout = () => {
  const { pathname } = useLocation()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const currentLabel = NAV_ITEMS.find((item) => item.to === pathname)?.label

  // <main> is the scroll container, so reset it on every page change
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="hidden w-60 flex-shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
        <div className="border-b border-border px-5 py-5">
          <Brand />
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <SidebarNav />
        </div>
        <div className="space-y-4 border-t border-border px-5 py-4">
          <UserMenu />
          <a
            href={SOURCE_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="h-3.5 w-3.5" /> View source on GitHub
          </a>
        </div>
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="relative z-50 flex h-full w-64 flex-col border-r border-border bg-sidebar"
            data-testid="mobile-nav-drawer"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <Brand />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
              <SidebarNav onNavigate={() => setDrawerOpen(false)} />
            </div>
            <div className="border-t border-border px-5 py-4">
              <UserMenu />
            </div>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex flex-shrink-0 items-center gap-3 border-b border-border bg-sidebar px-4 py-3 lg:hidden">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
            className="text-muted-foreground transition-colors hover:text-foreground"
            data-testid="mobile-menu-btn"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <FinSightLogo className="h-5 w-5" />
            <span className="text-sm font-bold text-foreground">FinSight</span>
          </div>
          {currentLabel && (
            <span className="ml-auto text-xs text-muted-foreground">{currentLabel}</span>
          )}
        </header>

        <main ref={mainRef} className="flex-1 overflow-y-auto">
          <DemoBanner />
          <ErrorBoundary FallbackComponent={ErrorFallback} resetKeys={[pathname]}>
            <Suspense fallback={<PageSkeleton />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  )
}
