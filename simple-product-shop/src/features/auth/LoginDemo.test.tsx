import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoginDemo } from './LoginDemo'

const VALID_PASSWORD = 'Abcdefgh123!'
const DEMO_EMAIL = 'demo@example.com'
const WRONG_EMAIL = 'wrong@example.com'

function getEmailInput() {
  return screen.getByLabelText('Email')
}

function getPasswordInput() {
  return screen.getByLabelText('Password')
}

function getSubmitButton() {
  return screen.getByRole('button', { name: /log in/i })
}

describe('LoginDemo', () => {
  it('renderiza inputs de email y password', () => {
    render(<LoginDemo />)

    expect(getEmailInput()).toBeInTheDocument()
    expect(getPasswordInput()).toBeInTheDocument()
  })

  it('el botón está deshabilitado cuando el form es inválido', () => {
    render(<LoginDemo />)

    expect(getSubmitButton()).toBeDisabled()
  })

  it('el botón está habilitado cuando el form es válido', async () => {
    const user = userEvent.setup()
    render(<LoginDemo />)

    await user.type(getEmailInput(), DEMO_EMAIL)
    await user.type(getPasswordInput(), VALID_PASSWORD)

    expect(getSubmitButton()).toBeEnabled()
  })

  it('muestra mensaje de éxito con el email de demo', async () => {
    const user = userEvent.setup()
    render(<LoginDemo />)

    await user.type(getEmailInput(), DEMO_EMAIL)
    await user.type(getPasswordInput(), VALID_PASSWORD)
    await user.click(getSubmitButton())

    expect(screen.getByText(/login successful/i)).toBeInTheDocument()
  })

  it('muestra mensaje de bloqueo después de 3 intentos fallidos', async () => {
    const user = userEvent.setup()
    render(<LoginDemo />)

    // Intento 1 (falla: email distinto al de demo)
    await user.type(getEmailInput(), WRONG_EMAIL)
    await user.type(getPasswordInput(), VALID_PASSWORD)
    await user.click(getSubmitButton())

    await user.clear(getEmailInput())
    await user.clear(getPasswordInput())

    // Intento 2 (falla)
    await user.type(getEmailInput(), WRONG_EMAIL)
    await user.type(getPasswordInput(), VALID_PASSWORD)
    await user.click(getSubmitButton())

    await user.clear(getEmailInput())
    await user.clear(getPasswordInput())

    // Intento 3 (falla → bloquea el form)
    await user.type(getEmailInput(), WRONG_EMAIL)
    await user.type(getPasswordInput(), VALID_PASSWORD)
    await user.click(getSubmitButton())

    // No se limpian los campos después del bloqueo: ya están deshabilitados
    expect(screen.getByText(/too many failed attempts/i)).toBeInTheDocument()
    expect(getEmailInput()).toBeDisabled()
    expect(getPasswordInput()).toBeDisabled()
    expect(getSubmitButton()).toBeDisabled()
  })
})
