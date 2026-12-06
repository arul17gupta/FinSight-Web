import { createBrowserRouter } from 'react-router'
import { AppLayout, RootLayout } from '@/components/layout'
import { RouteErrorFallback } from '@/components/shared'
import { Routes } from '@/utils/constants/routes'
import { lazyWithRetry } from '@/utils/helpers/lazy-with-retry'
import { GuestOnly, RequireAuth, RequirePermission } from './guards'

const LoginPage = lazyWithRetry(() => import('@/pages/login-page'))
const SignupPage = lazyWithRetry(() => import('@/pages/signup-page'))
const HomePage = lazyWithRetry(() => import('@/pages/home-page'))
const TransactionsPage = lazyWithRetry(() => import('@/pages/transactions-page'))
const AnalyticsPage = lazyWithRetry(() => import('@/pages/analytics-page'))
const AdminUsersPage = lazyWithRetry(() => import('@/pages/admin-users-page'))
const NotFoundPage = lazyWithRetry(() => import('@/pages/not-found-page'))

// RootLayout holds the server wake gate, Suspense and alerts for every page.
// Signed-in pages also load inside AppLayout's page error boundary.
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorFallback />,
    children: [
      {
        element: <GuestOnly />,
        children: [
          { path: Routes.LOGIN, element: <LoginPage /> },
          { path: Routes.SIGNUP, element: <SignupPage /> },
        ],
      },
      {
        element: <RequireAuth />,
        children: [
          {
            path: Routes.HOME,
            element: <AppLayout />,
            children: [
              { index: true, element: <HomePage /> },
              { path: Routes.TRANSACTIONS, element: <TransactionsPage /> },
              { path: Routes.ANALYTICS, element: <AnalyticsPage /> },
              {
                path: Routes.ADMIN_USERS,
                element: (
                  <RequirePermission permission="canManageUsers">
                    <AdminUsersPage />
                  </RequirePermission>
                ),
              },
              { path: '*', element: <NotFoundPage /> },
            ],
          },
        ],
      },
    ],
  },
])
