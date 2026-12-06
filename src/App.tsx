import { useState } from 'react'
import { HomePage } from './pages/HomePage'
import { TransactionsPage } from './pages/TransactionsPage'
import { AnalyticsPage } from './pages/AnalyticsPage'
import { useAppConfig } from './lib/useAppConfig'
import { FinSightLogo } from './components/finsight-logo'
import { ServerWakeGate } from './components/server-wake-gate'
import {
  LayoutDashboard,
  CreditCard,
  BarChart3,
  Menu,
  X,
  Github,
  Eye,
} from 'lucide-react'

type Page = 'home' | 'transactions' | 'analytics'

const navigation = [
  { id: 'home' as Page, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions' as Page, label: 'Transactions', icon: CreditCard },
  { id: 'analytics' as Page, label: 'Analytics', icon: BarChart3 },
]

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage onNavigate={setCurrentPage} />
      case 'transactions': return <TransactionsPage />
      case 'analytics': return <AnalyticsPage />
      default: return <HomePage onNavigate={setCurrentPage} />
    }
  }

  const NavLinks = () => (
    <nav className="flex flex-col gap-1 px-2">
      {navigation.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          id={`nav-${id}`}
          onClick={() => { setCurrentPage(id); setSidebarOpen(false) }}
          className={`nav-item ${currentPage === id ? 'nav-active' : ''}`}
        >
          <Icon className="h-4 w-4 flex-shrink-0" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ── Sidebar (desktop) ──────────────────────────────────── */}
      <aside
        className="hidden lg:flex flex-col w-60 flex-shrink-0 border-r border-border"
        style={{ background: 'var(--sidebar)' }}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-border">
          <FinSightLogo className="h-8 w-8 flex-shrink-0" />
          <div>
            <p className="text-sm font-bold text-foreground leading-tight">FinSight</p>
            <p className="text-xs text-muted-foreground">Personal Finance</p>
          </div>
        </div>

        {/* Links */}
        <div className="flex-1 py-4 overflow-y-auto">
          <NavLinks />
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-border">
          <a
            href="https://github.com/arul17gupta/FinSight"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="h-3.5 w-3.5" /> View source on GitHub
          </a>
        </div>
      </aside>

      {/* ── Mobile sidebar overlay ──────────────────────────────── */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          {/* Drawer */}
          <aside
            className="relative z-50 flex flex-col w-64 h-full border-r border-border"
            style={{ background: 'var(--sidebar)' }}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <FinSightLogo className="h-6 w-6" />
                <span className="font-bold text-foreground">FinSight</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 py-4 overflow-y-auto">
              <NavLinks />
            </div>
          </aside>
        </div>
      )}

      {/* ── Main content area ───────────────────────────────────── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <header
          className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-border flex-shrink-0"
          style={{ background: 'var(--sidebar)' }}
        >
          <button
            id="mobile-menu-btn"
            onClick={() => setSidebarOpen(true)}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <FinSightLogo className="h-5 w-5" />
            <span className="font-bold text-foreground text-sm">FinSight</span>
          </div>
          <div className="ml-auto text-xs text-muted-foreground">
            {navigation.find(n => n.id === currentPage)?.label}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <ServerWakeGate>
            <DemoBanner />
            {renderPage()}
          </ServerWakeGate>
        </main>
      </div>
    </div>
  )
}

// Shown only on the public demo, where the server rejects every write
function DemoBanner() {
  const { readOnly } = useAppConfig()
  if (!readOnly) return null
  return (
    <div
      data-testid="demo-readonly-banner"
      className="flex items-center gap-2 px-6 py-2 text-xs text-muted-foreground border-b border-border"
    >
      <Eye className="h-3.5 w-3.5 flex-shrink-0" />
      Read-only demo with sample data. Run FinSight locally to add or edit transactions.
    </div>
  )
}

export default App
