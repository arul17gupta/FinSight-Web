import { ArrowRight, Eye } from 'lucide-react'
import { selectUser } from '@/redux/features/auth.slice'
import { useAppSelector } from '@/redux/hooks'
import { useSignOut } from '@/hooks/use-sign-out'
import { Routes } from '@/utils/constants/routes'

/** Shown in the shared recruiter demo account, where the server rejects every write. */
export const DemoBanner = () => {
  const user = useAppSelector(selectUser)
  const signOut = useSignOut()
  if (user?.role !== 'DEMO') return null

  return (
    <div
      className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border bg-primary/5 px-6 py-2 text-xs text-muted-foreground"
      data-testid="demo-readonly-banner"
    >
      <span className="flex items-center gap-2">
        <Eye className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
        Read-only demo with a year of sample data.
      </span>
      <button
        type="button"
        onClick={() => signOut(Routes.SIGNUP)}
        className="flex items-center gap-1 font-medium text-primary hover:underline"
        data-testid="demo-banner-signup-btn"
      >
        Create your own account to add transactions <ArrowRight className="h-3 w-3" />
      </button>
    </div>
  )
}
