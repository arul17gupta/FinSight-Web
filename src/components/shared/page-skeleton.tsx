import { Skeleton } from '@/components/ui/skeleton'

/** Placeholder while a page's code or first data is loading. */
export const PageSkeleton = () => (
  <div className="mx-auto max-w-5xl space-y-6 p-6" data-testid="page-skeleton" aria-busy="true">
    <Skeleton className="h-8 w-48" />
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: 4 }, (_, i) => (
        <Skeleton key={i} className="h-24 rounded-xl" />
      ))}
    </div>
    <Skeleton className="h-72 rounded-xl" />
  </div>
)
