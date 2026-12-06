import { createBrowserRouter } from 'react-router'
import { AppLayout } from '@/components/layout'
import { RouteErrorFallback } from '@/components/shared'
import { Routes } from '@/utils/constants/routes'
import { lazyWithRetry } from '@/utils/helpers/lazy-with-retry'

const HomePage = lazyWithRetry(() => import('@/pages/home-page'))
const TransactionsPage = lazyWithRetry(() => import('@/pages/transactions-page'))
const AnalyticsPage = lazyWithRetry(() => import('@/pages/analytics-page'))
const NotFoundPage = lazyWithRetry(() => import('@/pages/not-found-page'))

// Pages load inside AppLayout's Suspense and page error boundary.
export const router = createBrowserRouter([
  {
    path: Routes.HOME,
    element: <AppLayout />,
    errorElement: <RouteErrorFallback />,
    children: [
      { index: true, element: <HomePage /> },
      { path: Routes.TRANSACTIONS, element: <TransactionsPage /> },
      { path: Routes.ANALYTICS, element: <AnalyticsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
