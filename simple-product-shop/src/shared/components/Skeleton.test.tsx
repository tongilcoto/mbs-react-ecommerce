import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Skeleton } from './Skeleton'

describe('Skeleton', () => {
  it('renderiza con animación pulse y role="status"', () => {
    render(<Skeleton />)

    const skeleton = screen.getByRole('status')
    expect(skeleton).toBeInTheDocument()
    expect(skeleton).toHaveClass('animate-pulse')
  })

  it('aplica la clase correcta para la variante "text" (default)', () => {
    render(<Skeleton variant="text" />)

    expect(screen.getByRole('status')).toHaveClass('rounded')
  })

  it('aplica la clase correcta para la variante "rectangular"', () => {
    render(<Skeleton variant="rectangular" />)

    const skeleton = screen.getByRole('status')
    expect(skeleton).not.toHaveClass('rounded')
    expect(skeleton).not.toHaveClass('rounded-full')
  })

  it('aplica la clase correcta para la variante "circular"', () => {
    render(<Skeleton variant="circular" />)

    expect(screen.getByRole('status')).toHaveClass('rounded-full')
  })

  it('acepta width y height custom', () => {
    render(<Skeleton width={100} height={20} />)

    expect(screen.getByRole('status')).toHaveStyle({
      width: '100px',
      height: '20px',
    })
  })
})
