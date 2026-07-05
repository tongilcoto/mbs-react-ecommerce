import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PasswordInput } from './PasswordInput'

describe('PasswordInput', () => {
  it('renderiza el input de password', () => {
    render(
      <PasswordInput value="" onChange={vi.fn()} showRequirements={false} />,
    )

    const input = screen.getByLabelText('Password')
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('type', 'password')
  })

  it('llama a onChange cuando el usuario escribe', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <PasswordInput value="" onChange={onChange} showRequirements={false} />,
    )

    await user.type(screen.getByLabelText('Password'), 'p')

    expect(onChange).toHaveBeenCalledWith('p')
  })

  it('muestra los requisitos cuando showRequirements es true', () => {
    render(
      <PasswordInput value="" onChange={vi.fn()} showRequirements={true} />,
    )

    expect(screen.getByText('At least 12 characters')).toBeInTheDocument()
    expect(screen.getByText('One uppercase letter')).toBeInTheDocument()
    expect(screen.getByText('One lowercase letter')).toBeInTheDocument()
    expect(screen.getByText('One number')).toBeInTheDocument()
    expect(screen.getByText('One special character')).toBeInTheDocument()
  })

  it('muestra el indicador de fortaleza', () => {
    render(
      <PasswordInput
        value="Abcdefghij12345!"
        onChange={vi.fn()}
        showRequirements={false}
      />,
    )

    expect(screen.getByTestId('password-strength')).toHaveTextContent(
      'Strong',
    )
  })

  it('deshabilita el input y el botón de toggle cuando disabled es true', () => {
    render(
      <PasswordInput
        value=""
        onChange={vi.fn()}
        showRequirements={false}
        disabled
      />,
    )

    expect(screen.getByLabelText('Password')).toBeDisabled()
    expect(screen.getByRole('button', { name: /show|hide/i })).toBeDisabled()
  })
})
