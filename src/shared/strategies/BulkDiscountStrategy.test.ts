import { BulkDiscountStrategy } from './BulkDiscountStrategy'
import { CartItem } from '../types'
import { describe, it, expect } from 'vitest'

const makeItem = (price: number, quantity: number): CartItem => ({
  product: { id: 1, name: 'Test', price, image: '', description: '' },
  quantity
})

describe('BulkDiscountStrategy', () => {
  const strategy = new BulkDiscountStrategy()

  it('has correct name', () => {
    expect(strategy.name).toBe('Bulk Discount')
  })

  it('is not applicable for < 5 items', () => {
    expect(strategy.isApplicable([makeItem(10, 4)])).toBe(false)
  })

  it('is applicable for >= 5 items', () => {
    expect(strategy.isApplicable([makeItem(10, 5)])).toBe(true)
  })

  it('calculates 10% discount', () => {
    expect(strategy.calculate([makeItem(10, 5)])).toBe(5)
  })

  it('only discounts items with 5+ quantity', () => {
    const items = [makeItem(10, 3), makeItem(20, 5)]
    expect(strategy.calculate(items)).toBe(10) // Solo $100 * 10%
  })
})