import { test, expect } from '@playwright/test'
import { ProductCatalogPage } from './pages/ProductCatalogPage'
import { ShoppingCartPage } from './pages/ShoppingCartPage'

const PRODUCT = 'Wireless Headphones'

test.beforeEach(async ({ page }) => {
  const catalog = new ProductCatalogPage(page)
  await catalog.goto()
  await page.evaluate(() => localStorage.clear())
  await page.reload()
})

test.describe('Visual regression', () => {
  test('homepage con el catálogo de productos', async ({ page }) => {
    await expect(page).toHaveScreenshot('homepage-catalog.png')
  })

  test('carrito con items', async ({ page }) => {
    const catalog = new ProductCatalogPage(page)
    const cart = new ShoppingCartPage(page)

    await catalog.addToCart(PRODUCT)
    await expect(cart.getItem(PRODUCT)).toBeVisible()

    await expect(page).toHaveScreenshot('cart-with-items.png')
  })
})
