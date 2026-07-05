import { useEffect } from 'react'

const AUTO_CLOSE_DURATION_MS = 3000

type ToastVariant = 'success' | 'error' | 'info'

const VARIANT_CLASS: Record<ToastVariant, string> = {
  success: 'bg-green-700',
  error: 'bg-red-600',
  info: 'bg-blue-600',
}

interface ToastProps {
  message: string
  variant: ToastVariant
  onClose: () => void
}

export function Toast({ message, variant, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, AUTO_CLOSE_DURATION_MS)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`flex items-center gap-3 rounded-lg px-4 py-3 text-white shadow-lg ${VARIANT_CLASS[variant]}`}
    >
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="cursor-pointer text-white/80 hover:text-white"
      >
        ✕
      </button>
    </div>
  )
}
