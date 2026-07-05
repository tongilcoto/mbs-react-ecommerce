import { Skeleton } from '@/shared/components/Skeleton'

export function ProductCardSkeleton() {
  return (
    <div className="rounded-lg border border-gray-200 p-4 shadow-md">
      <Skeleton variant="rectangular" height="10rem" width="100%" />
      <div className="mt-2">
        <Skeleton variant="text" width="70%" height="1.25rem" />
      </div>
      <div className="mt-2">
        <Skeleton variant="text" width="100%" height="0.875rem" />
      </div>
      <div className="mt-1">
        <Skeleton variant="text" width="40%" height="1rem" />
      </div>
      <div className="mt-3">
        <Skeleton variant="rectangular" width="100%" height="2.5rem" />
      </div>
    </div>
  )
}
