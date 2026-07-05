import { describe, it, expect } from 'vitest'
import { formatPrice } from './formatPrice'

describe('formatPrice', () => {
  it('formatea un número entero con dos decimales', () => {
    expect(formatPrice(10)).toBe('$10.00')
  })

  it('formatea un número decimal', () => {
    expect(formatPrice(9.5)).toBe('$9.50')
  })

  it('formatea cero', () => {
    expect(formatPrice(0)).toBe('$0.00')
  })

  it('redondea a dos decimales cuando hay más precisión', () => {
    expect(formatPrice(9.999)).toBe('$10.00')
  })

  it('formatea números grandes con separador de miles', () => {
    expect(formatPrice(1234.5)).toBe('$1,234.50')
  })

  it('formatea números grandes enteros con separador de miles', () => {
    expect(formatPrice(1000000)).toBe('$1,000,000.00')
  })
})
