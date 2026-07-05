import { test, expect } from '@playwright/test'
import { ProductCatalogPage } from './pages/ProductCatalogPage'
import { ShoppingCartPage } from './pages/ShoppingCartPage'

const PRODUCT = 'Wireless Headphones'
const BULK_PRODUCT = 'Laptop Stand'
const BULK_MIN_QUANTITY = 5

test.beforeEach(async ({ page }) => {
  const catalog = new ProductCatalogPage(page)
  await catalog.goto()
  await page.evaluate(() => localStorage.clear())
  await page.reload()
})

test.describe('Shopping journey', () => {
  test('el carrito está vacío inicialmente', async ({ page }) => {
    const cart = new ShoppingCartPage(page)

    await expect(cart.emptyMessage).toBeVisible()
  })

  test('agregar un producto lo muestra en el carrito', async ({ page }) => {
    const catalog = new ProductCatalogPage(page)
    const cart = new ShoppingCartPage(page)

    await catalog.addToCart(PRODUCT)

    await expect(cart.getItem(PRODUCT)).toBeVisible()
    expect(await cart.getQuantity(PRODUCT)).toBe('1')
  })

  test('muestra un toast de confirmación al agregar un producto y se puede cerrar manualmente', async ({
    page,
  }) => {
    const catalog = new ProductCatalogPage(page)

    await catalog.addToCart(PRODUCT)

    const toast = page.getByRole('alert')
    await expect(toast).toBeVisible()
    await expect(toast).toContainText(`${PRODUCT} added to cart!`)

    await toast.getByRole('button', { name: /close/i }).click()
    await expect(toast).not.toBeVisible()
  })

  test('el toast se auto-cierra después de unos segundos', async ({
    page,
  }) => {
    const catalog = new ProductCatalogPage(page)

    await catalog.addToCart(PRODUCT)

    const toast = page.getByRole('alert')
    await expect(toast).toBeVisible()
    await expect(toast).not.toBeVisible({ timeout: 4000 })
  })

  test('agregar el mismo producto incrementa la cantidad', async ({
    page,
  }) => {
    const catalog = new ProductCatalogPage(page)
    const cart = new ShoppingCartPage(page)

    await catalog.addToCart(PRODUCT)
    await catalog.addToCart(PRODUCT)

    expect(await cart.getQuantity(PRODUCT)).toBe('2')
  })

  test('los botones +/- modifican la cantidad correctamente', async ({
    page,
  }) => {
    const catalog = new ProductCatalogPage(page)
    const cart = new ShoppingCartPage(page)

    await catalog.addToCart(PRODUCT)
    expect(await cart.getQuantity(PRODUCT)).toBe('1')

    await cart.increaseQuantity(PRODUCT)
    expect(await cart.getQuantity(PRODUCT)).toBe('2')

    await cart.decreaseQuantity(PRODUCT)
    expect(await cart.getQuantity(PRODUCT)).toBe('1')
  })

  test('el botón remove elimina el item', async ({ page }) => {
    const catalog = new ProductCatalogPage(page)
    const cart = new ShoppingCartPage(page)

    await catalog.addToCart(PRODUCT)
    await expect(cart.getItem(PRODUCT)).toBeVisible()

    await cart.removeItem(PRODUCT)

    await expect(cart.getItem(PRODUCT)).toHaveCount(0)
    await expect(cart.emptyMessage).toBeVisible()
  })

  test('el descuento bulk aparece cuando hay 5+ items del mismo producto', async ({
    page,
  }) => {
    const catalog = new ProductCatalogPage(page)
    const cart = new ShoppingCartPage(page)

    for (let i = 0; i < BULK_MIN_QUANTITY; i++) {
      await catalog.addToCart(BULK_PRODUCT)
    }

    expect(await cart.getQuantity(BULK_PRODUCT)).toBe(
      String(BULK_MIN_QUANTITY),
    )
    await expect(page.getByText('Bulk Discount')).toBeVisible()
  })

  test('el carrito persiste después de refrescar la página', async ({
    page,
  }) => {
    const catalog = new ProductCatalogPage(page)
    const cart = new ShoppingCartPage(page)

    await catalog.addToCart(PRODUCT)
    await expect(cart.getItem(PRODUCT)).toBeVisible()

    await page.reload()

    await expect(cart.getItem(PRODUCT)).toBeVisible()
    expect(await cart.getQuantity(PRODUCT)).toBe('1')
  })
})
