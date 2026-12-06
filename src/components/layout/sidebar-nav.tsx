import { NavLink } from 'react-router'
import { usePermissions } from '@/hooks/use-permissions'
import { cn } from '@/lib/utils'
import { Routes } from '@/utils/constants/routes'
import { NAV_ITEMS } from './constants'

export const SidebarNav = ({ onNavigate }: { onNavigate?: () => void }) => {
  const permissions = usePermissions()
  const items = NAV_ITEMS.filter((item) => !item.permission || permissions[item.permission])

  return (
    <nav className="flex flex-col gap-1 px-2" aria-label="Main">
      {items.map(({ to, label, icon: Icon, testId }) => (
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
}
