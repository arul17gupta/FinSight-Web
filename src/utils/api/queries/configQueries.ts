import { useQuery } from '@tanstack/react-query'
import { getApi } from '../api.utils'

export const configKeys = {
  all: ['config'] as const,
}

export const useAppConfigQuery = () =>
  useQuery({
    queryKey: configKeys.all,
    queryFn: () => getApi<AppConfig.Config>('/config'),
    staleTime: Infinity,
  })
