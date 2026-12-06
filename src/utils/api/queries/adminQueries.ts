import { useQuery } from '@tanstack/react-query'
import { getApi } from '../api.utils'

export const adminKeys = {
  all: ['admin'] as const,
  users: () => [...adminKeys.all, 'users'] as const,
}

export const useAdminUsersQuery = () =>
  useQuery({
    queryKey: adminKeys.users(),
    queryFn: () => getApi<Auth.UserSummary[]>('/admin/users'),
  })
