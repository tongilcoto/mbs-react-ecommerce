type SkeletonVariant = 'text' | 'rectangular' | 'circular'

const VARIANT_CLASS: Record<SkeletonVariant, string> = {
  text: 'rounded',
  rectangular: '',
  circular: 'rounded-full',
}

interface SkeletonProps {
  variant?: SkeletonVariant
  width?: string | number
  height?: string | number
}

export function Skeleton({
  variant = 'text',
  width,
  height,
}: SkeletonProps) {
  return (
    <div
      role="status"
      style={{ width, height }}
      className={`animate-pulse bg-gray-200 ${VARIANT_CLASS[variant]}`}
    />
  )
}
