import type { DiscountStrategy } from './DiscountStrategy'
import type { CartItem } from '@/shared/types'

export interface DiscountBreakdownEntry {
  name: string
  amount: number
}

export class DiscountCalculator {
  private readonly strategies: DiscountStrategy[]

  constructor(strategies: DiscountStrategy[]) {
    this.strategies = strategies
  }

  calculate(items: CartItem[], subtotal: number): number {
    return this.getBreakdown(items, subtotal).reduce(
      (totalDiscount, entry) => totalDiscount + entry.amount,
      0,
    )
  }

  getBreakdown(
    items: CartItem[],
    subtotal: number,
  ): DiscountBreakdownEntry[] {
    const breakdown: DiscountBreakdownEntry[] = []
    let remaining = subtotal

    for (const strategy of this.strategies) {
      if (!strategy.isApplicable(items, remaining)) continue

      const amount = strategy.calculate(items, remaining)
      breakdown.push({ name: strategy.name, amount })
      remaining -= amount
    }

    return breakdown
  }
}
