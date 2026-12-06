import { Link } from 'react-router'
import { Routes } from '@/utils/constants/routes'

const NotFoundPage = () => (
  <div className="flex min-h-[60vh] items-center justify-center p-6" data-testid="not-found">
    <div className="space-y-3 text-center">
      <p className="text-gradient text-5xl font-bold">404</p>
      <p className="text-sm text-muted-foreground">There's no page at this address.</p>
      <Link to={Routes.HOME} className="text-sm text-primary hover:underline">
        Back to the dashboard
      </Link>
    </div>
  </div>
)

export default NotFoundPage
