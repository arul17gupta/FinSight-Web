import { ArrowRight, Briefcase } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { showAlert } from '@/redux/features/alert.slice'
import { useAppDispatch } from '@/redux/hooks'
import { useDemoLogin } from '@/utils/api/mutations/authMutations'

/**
 * One click into a read-only demo account with a year of sample data, so a recruiter can
 * see the product without signing up. The guest-only route sends them on once signed in.
 */
export const RecruiterDemoCard = () => {
  const dispatch = useAppDispatch()
  const demoLogin = useDemoLogin()

  const openDemo = () =>
    demoLogin.mutate(undefined, {
      onError: (error) =>
        dispatch(
          showAlert({
            variant: 'error',
            title: "Couldn't open the demo",
            description: error.message,
          }),
        ),
    })

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-primary/30 bg-gradient-to-br from-primary/15 to-accent/10 p-5"
      data-testid="auth-recruiter-card"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
          <Briefcase className="h-4 w-4" />
        </span>
        <div className="flex-1 space-y-3">
          <div>
            <p className="text-sm font-semibold text-foreground">Recruiter, or just looking?</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              Skip sign-up. Open a read-only demo account with a year of sample transactions and
              analytics.
            </p>
          </div>
          <Button
            onClick={openDemo}
            disabled={demoLogin.isPending}
            className="w-full gap-2"
            data-testid="auth-recruiter-demo-btn"
          >
            {demoLogin.isPending ? 'Opening the demo…' : 'Explore the demo, no sign-up'}
            {!demoLogin.isPending && <ArrowRight className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
