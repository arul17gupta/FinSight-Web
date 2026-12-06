import { NavLink } from 'react-router'
import { cn } from '@/lib/utils'
import { Routes } from '@/utils/constants/routes'
import { NAV_ITEMS } from './constants'

export const SidebarNav = ({ onNavigate }: { onNavigate?: () => void }) => (
  <nav className="flex flex-col gap-1 px-2" aria-label="Main">
    {NAV_ITEMS.map(({ to, label, icon: Icon, testId }) => (
      <NavLink
        key={to}
        to={to}
        end={to === Routes.HOME}
        onClick={onNavigate}
        className={({ isActive }) => cn('nav-item', isActive && 'nav-active')}
        data-testid={testId}
      >
        <Icon className="h-4 w-4 flex-shrink-0" />
        <span>{label}</span>
      </NavLink>
    ))}
  </nav>
)
