import type { Page, Locator } from '@playwright/test'
import { UI_TEXT } from '../../src/shared/constants/ui'

export class ShoppingCartPage {
  readonly page: Page
  readonly heading: Locator
  readonly emptyMessage: Locator
  readonly checkoutButton: Locator
  readonly subtotal: Locator
  readonly total: Locator
  readonly cartItems: Locator

  constructor(page: Page) {
    this.page = page
    this.heading = page.getByRole('heading', { name: 'Shopping Cart' })
    this.emptyMessage = page.getByText(UI_TEXT.emptyCart)
    this.checkoutButton = page.getByRole('button', { name: UI_TEXT.checkout })
    this.subtotal = page.getByTestId('cart-summary-subtotal')
    this.total = page.getByTestId('cart-summary-total')
    this.cartItems = page.getByTestId('cart-item')
  }

  getItem(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName })
  }

  async increaseQuantity(productName: string) {
    await this.getItem(productName)
      .getByRole('button', { name: 'increase quantity' })
      .click()
  }

  async decreaseQuantity(productName: string) {
    await this.getItem(productName)
      .getByRole('button', { name: 'decrease quantity' })
      .click()
  }

  async removeItem(productName: string) {
    await this.getItem(productName)
      .getByRole('button', { name: UI_TEXT.removeFromCart })
      .click()
  }

  async getQuantity(productName: string): Promise<string> {
    return this.getItem(productName).getByTestId('cart-item-quantity').innerText()
  }
}
