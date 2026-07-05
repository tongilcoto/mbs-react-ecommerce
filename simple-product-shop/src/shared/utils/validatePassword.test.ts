import { describe, it, expect } from 'vitest'
import { validatePassword } from './validatePassword'

describe('validatePassword', () => {
  it('falla con menos de 12 caracteres (error específico)', () => {
    const result = validatePassword('Abc123!@#a') // 10 chars, cumple el resto

    expect(result.isValid).toBe(false)
    expect(result.errors).toContain(
      'Password must be at least 12 characters long',
    )
  })

  it('falla sin mayúscula (error específico)', () => {
    const result = validatePassword('abcdefgh123!') // 12 chars, sin mayúscula

    expect(result.isValid).toBe(false)
    expect(result.errors).toContain(
      'Password must contain at least one uppercase letter',
    )
  })

  it('falla sin minúscula (error específico)', () => {
    const result = validatePassword('ABCDEFGH123!') // 12 chars, sin minúscula

    expect(result.isValid).toBe(false)
    expect(result.errors).toContain(
      'Password must contain at least one lowercase letter',
    )
  })

  it('falla sin número (error específico)', () => {
    const result = validatePassword('Abcdefgh!@#$') // 12 chars, sin número

    expect(result.isValid).toBe(false)
    expect(result.errors).toContain(
      'Password must contain at least one number',
    )
  })

  it('falla sin caracter especial (error específico)', () => {
    const result = validatePassword('Abcdefgh1234') // 12 chars, sin especial

    expect(result.isValid).toBe(false)
    expect(result.errors).toContain(
      'Password must contain at least one special character',
    )
  })

  it('strength es "weak" para passwords inválidos', () => {
    const result = validatePassword('abc')

    expect(result.isValid).toBe(false)
    expect(result.strength).toBe('weak')
  })

  it('strength es "medium" para passwords válidos de 12 a 15 caracteres', () => {
    const result = validatePassword('Abcdefgh123!') // 12 chars, válido

    expect(result.isValid).toBe(true)
    expect(result.strength).toBe('medium')
  })

  it('strength es "strong" para passwords válidos de 16+ caracteres', () => {
    const result = validatePassword('Abcdefghij12345!') // 16 chars, válido

    expect(result.isValid).toBe(true)
    expect(result.strength).toBe('strong')
  })

  it('un password válido retorna isValid true y errors vacío', () => {
    const result = validatePassword('Abcdefgh123!')

    expect(result.isValid).toBe(true)
    expect(result.errors).toEqual([])
  })
})
