import { Link } from 'react-router'
import { AuthShell, SignupForm } from '@/components/auth'
import { Routes } from '@/utils/constants/routes'

const SignupPage = () => (
  <AuthShell title="Create your account" subtitle="Your transactions stay private to your account.">
    <SignupForm />

    <p className="text-center text-sm text-muted-foreground">
      Already have an account?{' '}
      <Link
        to={Routes.LOGIN}
        className="font-medium text-primary hover:underline"
        data-testid="signup-login-link"
      >
        Sign in
      </Link>
      {' · '}
      <Link to={Routes.LOGIN} className="hover:text-foreground hover:underline">
        Just looking? Try the demo
      </Link>
    </p>
  </AuthShell>
)

export default SignupPage
