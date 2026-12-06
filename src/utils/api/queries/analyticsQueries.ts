import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { getApi } from '../api.utils'

export const analyticsKeys = {
  all: ['analytics'] as const,
  overview: () => [...analyticsKeys.all, 'overview'] as const,
  monthly: (months: number) => [...analyticsKeys.all, 'monthly', months] as const,
  insights: () => [...analyticsKeys.all, 'insights'] as const,
}

type Options<T> = Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'>

export const useAnalyticsOverviewQuery = (options?: Options<Analytics.Overview>) =>
  useQuery({
    queryKey: analyticsKeys.overview(),
    queryFn: () => getApi<Analytics.Overview>('/analytics'),
    ...options,
  })

export const useMonthlyAnalyticsQuery = (months = 6, options?: Options<Analytics.Monthly[]>) =>
  useQuery({
    queryKey: analyticsKeys.monthly(months),
    queryFn: () => getApi<Analytics.Monthly[]>('/analytics/monthly', { params: { months } }),
    ...options,
  })

export const useInsightsQuery = (options?: Options<Analytics.Insights>) =>
  useQuery({
    queryKey: analyticsKeys.insights(),
    queryFn: () => getApi<Analytics.Insights>('/analytics/insights'),
    ...options,
  })
