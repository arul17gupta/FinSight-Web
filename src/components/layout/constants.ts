import { BarChart3, CreditCard, LayoutDashboard, Users, type LucideIcon } from 'lucide-react'
import { Routes, type AppRoute } from '@/utils/constants/routes'

interface NavItem {
  to: AppRoute
  label: string
  icon: LucideIcon
  testId: string
  /** Shown only to users who have this permission */
  permission?: keyof Auth.Permissions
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
  {
    to: Routes.ADMIN_USERS,
    label: 'Users',
    icon: Users,
    testId: 'nav-admin-users-link',
    permission: 'canManageUsers',
  },
]

export const ROLE_LABELS: Record<Auth.Role, string> = {
  USER: 'Personal account',
  ADMIN: 'Admin',
  DEMO: 'Recruiter view (read-only)',
}

export const SOURCE_URL = 'https://github.com/arul17gupta/FinSight'
