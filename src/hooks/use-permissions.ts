import { selectPermissions } from '@/redux/features/auth.slice'
import { useAppSelector } from '@/redux/hooks'

export const usePermissions = () => useAppSelector(selectPermissions)
