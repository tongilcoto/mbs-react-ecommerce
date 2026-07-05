import type { ReactNode } from 'react'
import { SentryErrorBoundary } from './infrastructure/SentryErrorBoundary'
import { CartProvider } from './context/CartContext'

interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <SentryErrorBoundary>
      <CartProvider>{children}</CartProvider>
    </SentryErrorBoundary>
  )
}
