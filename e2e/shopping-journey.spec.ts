
import { test, expect } from '@playwright/test'
import { ProductCatalogPage } from './pages/ProductCatalogPage'
import { ShoppingCartPage } from './pages/ShoppingCartPage'

test.describe('Shopping Journey', () => {
  let catalog: ProductCatalogPage
  let cart: ShoppingCartPage

  test.beforeEach(async ({ page }) => {
    // Limpiar localStorage antes de cada test
    // IMPORTANTE: NO usar addInitScript (se ejecuta en cada page load incluyendo reload)
    // En su lugar, navegar primero y luego limpiar con page.evaluate
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    catalog = new ProductCatalogPage(page)
    cart = new ShoppingCartPage(page)
    await page.reload()
  })

  test('should show empty cart initially', async () => {
    await expect(cart.emptyMessage).toBeVisible()
  })

  test('should add product to cart', async () => {
    await catalog.addToCart('Wireless Headphones')
    await expect(cart.getCartItem('Wireless Headphones')).toBeVisible()
    await expect(cart.emptyMessage).not.toBeVisible()
  })

  test('should increment quantity when adding same product', async () => {
    await catalog.addToCart('Wireless Headphones')
    await catalog.addToCart('Wireless Headphones')
    expect(await cart.getItemQuantity('Wireless Headphones')).toBe('2')
  })

  test('should update quantity with +/- buttons', async () => {
    await catalog.addToCart('Wireless Headphones')
    await cart.increaseQuantity('Wireless Headphones')
    expect(await cart.getItemQuantity('Wireless Headphones')).toBe('2')
    await cart.decreaseQuantity('Wireless Headphones')
    expect(await cart.getItemQuantity('Wireless Headphones')).toBe('1')
  })

  test('should remove item from cart', async () => {
    await catalog.addToCart('Wireless Headphones')
    await cart.removeItem('Wireless Headphones')
    await expect(cart.emptyMessage).toBeVisible()
  })

  test('should apply bulk discount for 5+ items', async () => {
    await catalog.addToCart('Wireless Headphones') // $79.99
    // Incrementar a 5
    for (let i = 0; i < 4; i++) {
      await cart.increaseQuantity('Wireless Headphones')
    }
    // Debería mostrar descuento bulk
    await expect(cart.page.getByText(/bulk discount/i)).toBeVisible()
  })

  test('should persist cart after refresh', async ({ page }) => {
    await catalog.addToCart('Wireless Headphones')
    await page.reload()
    await expect(cart.getCartItem('Wireless Headphones')).toBeVisible()
  })
})