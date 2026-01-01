import type { Page, Locator } from '@playwright/test'

export class ProductCatalogPage {
  readonly page: Page
  readonly heading: Locator
  readonly productCards: Locator

  constructor(page: Page) {
    this.page = page
    this.heading = page.getByRole('heading', { name: /products/i })
    this.productCards = page.locator('[data-testid="product-card"]')
  }

  async goto() {
    await this.page.goto('/')
  }

  async addToCart(productName: string) {
    const card = this.page.locator('[data-testid="product-card"]', { hasText: productName })
    await card.getByRole('button', { name: /add to cart/i }).click()
  }

  getProduct(productName: string) {
    return this.page.locator('[data-testid="product-card"]', { hasText: productName })
  }
}