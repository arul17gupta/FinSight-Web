import { Eye } from 'lucide-react'
import { useAppConfigQuery } from '@/utils/api/queries/configQueries'

/** Shown only on the public demo, where the server rejects every write. */
export const DemoBanner = () => {
  const { data } = useAppConfigQuery()
  if (!data?.readOnly) return null

  return (
    <div
      className="flex items-center gap-2 border-b border-border px-6 py-2 text-xs text-muted-foreground"
      data-testid="demo-readonly-banner"
    >
      <Eye className="h-3.5 w-3.5 flex-shrink-0" />
      Read-only demo with sample data. Run FinSight locally to add or edit transactions.
    </div>
  )
}
