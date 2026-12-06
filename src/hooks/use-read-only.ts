import { usePermissions } from './use-permissions'

/** True when the signed-in account can't change transactions (the recruiter demo account). */
export const useReadOnly = () => !usePermissions().canEditTransactions
