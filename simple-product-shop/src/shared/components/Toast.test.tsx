import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Toast } from './Toast'

describe('Toast', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renderiza el mensaje con role="alert"', () => {
    render(
      <Toast message="Added to cart!" variant="success" onClose={vi.fn()} />,
    )

    const toast = screen.getByRole('alert')
    expect(toast).toHaveTextContent('Added to cart!')
  })

  it('aplica el color verde para la variante "success"', () => {
    render(<Toast message="Done" variant="success" onClose={vi.fn()} />)

    expect(screen.getByRole('alert')).toHaveClass('bg-green-700')
  })

  it('aplica el color rojo para la variante "error"', () => {
    render(<Toast message="Something failed" variant="error" onClose={vi.fn()} />)

    expect(screen.getByRole('alert')).toHaveClass('bg-red-600')
  })

  it('aplica el color azul para la variante "info"', () => {
    render(<Toast message="Heads up" variant="info" onClose={vi.fn()} />)

    expect(screen.getByRole('alert')).toHaveClass('bg-blue-600')
  })

  it('llama a onClose cuando se hace click en el botón de cerrar', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<Toast message="Added to cart!" variant="success" onClose={onClose} />)

    await user.click(screen.getByRole('button', { name: /close/i }))

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('se auto-cierra después de 3 segundos', () => {
    vi.useFakeTimers()
    const onClose = vi.fn()
    render(<Toast message="Added to cart!" variant="success" onClose={onClose} />)

    expect(onClose).not.toHaveBeenCalled()

    vi.advanceTimersByTime(3000)

    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
