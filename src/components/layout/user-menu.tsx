import { LogOut } from 'lucide-react'
import { selectUser } from '@/redux/features/auth.slice'
import { useAppSelector } from '@/redux/hooks'
import { useSignOut } from '@/hooks/use-sign-out'
import { ROLE_LABELS } from './constants'

/** Who is signed in, plus sign out. Sits at the foot of the sidebar and the mobile drawer. */
export const UserMenu = () => {
  const user = useAppSelector(selectUser)
  const signOut = useSignOut()
  if (!user) return null

  const initial = user.name.trim().charAt(0).toUpperCase() || '?'

  return (
    <div className="flex items-center gap-3" data-testid="sidebar-user-menu">
      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
        {initial}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground" data-testid="sidebar-user-name">
          {user.name}
        </p>
        <p className="truncate text-xs text-muted-foreground" data-testid="sidebar-user-role">
          {ROLE_LABELS[user.role]}
        </p>
      </div>
      <button
        type="button"
        onClick={() => signOut()}
        aria-label="Sign out"
        title="Sign out"
        className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        data-testid="sidebar-sign-out-btn"
      >
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  )
}
