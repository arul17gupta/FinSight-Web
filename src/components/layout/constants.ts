import { BarChart3, CreditCard, LayoutDashboard, type LucideIcon } from 'lucide-react'
import { Routes, type AppRoute } from '@/utils/constants/routes'

interface NavItem {
  to: AppRoute
  label: string
  icon: LucideIcon
  testId: string
}

export const NAV_ITEMS: NavItem[] = [
  { to: Routes.HOME, label: 'Dashboard', icon: LayoutDashboard, testId: 'nav-dashboard-link' },
  {
    to: Routes.TRANSACTIONS,
    label: 'Transactions',
    icon: CreditCard,
    testId: 'nav-transactions-link',
  },
  { to: Routes.ANALYTICS, label: 'Analytics', icon: BarChart3, testId: 'nav-analytics-link' },
]

export const SOURCE_URL = 'https://github.com/arul17gupta/FinSight'
