import { useAppConfigQuery } from '@/utils/api/queries/configQueries'

/**
 * True when the server rejects writes (the public demo). Write buttons stay hidden until
 * the config arrives, so they never flash on the demo. If the config can't be loaded,
 * assume a normal server and show them.
 */
export const useReadOnly = () => {
  const { data, isError } = useAppConfigQuery()
  if (isError) return false
  return data?.readOnly ?? true
}
