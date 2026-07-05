import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { ProductCatalogPage } from './pages/ProductCatalogPage'
import { ShoppingCartPage } from './pages/ShoppingCartPage'

const PRODUCT = 'Wireless Headphones'

test.beforeEach(async ({ page }) => {
  const catalog = new ProductCatalogPage(page)
  await catalog.goto()
  await page.evaluate(() => localStorage.clear())
  await page.reload()
})

test.describe('Accessibility', () => {
  test('la homepage no tiene violaciones de accesibilidad (axe-core)', async ({
    page,
  }) => {
    const results = await new AxeBuilder({ page }).analyze()

    expect(results.violations).toEqual([])
  })

  test('el Login Demo expandido no tiene violaciones de accesibilidad', async ({
    page,
  }) => {
    await page.getByText('Login Demo (auth flow preview)').click()

    const results = await new AxeBuilder({ page }).analyze()

    expect(results.violations).toEqual([])
  })

  test('el carrito con items no tiene violaciones de accesibilidad', async ({
    page,
  }) => {
    const catalog = new ProductCatalogPage(page)
    await catalog.addToCart(PRODUCT)

    const results = await new AxeBuilder({ page }).analyze()

    expect(results.violations).toEqual([])
  })

  test('permite agregar un producto al carrito usando solo el teclado', async ({
    page,
  }) => {
    const cart = new ShoppingCartPage(page)

    await page.getByRole('button', { name: `Add to Cart` }).first().focus()
    await expect(
      page.getByRole('button', { name: `Add to Cart` }).first(),
    ).toBeFocused()

    await page.keyboard.press('Enter')

    await expect(cart.getItem(PRODUCT)).toBeVisible()
  })
})
