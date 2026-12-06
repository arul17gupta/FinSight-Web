import { Link } from 'react-router'
import { AuthShell, LoginForm, RecruiterDemoCard } from '@/components/auth'
import { Routes } from '@/utils/constants/routes'

const LoginPage = () => (
  <AuthShell title="Welcome back" subtitle="Sign in to see your transactions and analytics.">
    <RecruiterDemoCard />

    <div className="flex items-center gap-3 text-xs text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      or sign in to your account
      <span className="h-px flex-1 bg-border" />
    </div>

    <LoginForm />

    <p className="text-center text-sm text-muted-foreground">
      New to FinSight?{' '}
      <Link
        to={Routes.SIGNUP}
        className="font-medium text-primary hover:underline"
        data-testid="login-signup-link"
      >
        Create an account
      </Link>
    </p>
  </AuthShell>
)

export default LoginPage
