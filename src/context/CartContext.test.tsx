import React from 'react'
import { renderHook, act } from '@testing-library/react'
import { CartProvider, useCart } from './CartContext'
import { ReactNode } from 'react'
import { describe, beforeEach, it, expect } from 'vitest'

const wrapper = ({ children }: { children: ReactNode }) => (
  <CartProvider>{children}</CartProvider>
)

describe('CartContext', () => {
  const mockProduct = {
    id: 1,
    name: 'Test Product',
    price: 25,
    image: '/test.jpg',
    description: 'Test'
  }

  beforeEach(() => {
    localStorage.clear()
  })

  it('starts with empty cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    expect(result.current.state.items).toHaveLength(0)
    expect(result.current.itemCount).toBe(0)
    expect(result.current.subtotal).toBe(0)
  })

  it('adds new product with quantity 1', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(mockProduct))
    expect(result.current.state.items).toHaveLength(1)
    expect(result.current.state.items[0].quantity).toBe(1)
  })

  it('increments quantity when adding existing product', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(mockProduct))
    act(() => result.current.addItem(mockProduct))
    expect(result.current.state.items).toHaveLength(1)
    expect(result.current.state.items[0].quantity).toBe(2)
  })

  it('updates quantity', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(mockProduct))
    act(() => result.current.updateQuantity(1, 5))
    expect(result.current.state.items[0].quantity).toBe(5)
  })

  it('removes item when quantity set to 0', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(mockProduct))
    act(() => result.current.updateQuantity(1, 0))
    expect(result.current.state.items).toHaveLength(0)
  })

  it('removes item', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(mockProduct))
    act(() => result.current.removeItem(1))
    expect(result.current.state.items).toHaveLength(0)
  })

  it('clears cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(mockProduct))
    act(() => result.current.addItem({ ...mockProduct, id: 2 }))
    act(() => result.current.clearCart())
    expect(result.current.state.items).toHaveLength(0)
  })

  it('calculates itemCount correctly', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(mockProduct))
    act(() => result.current.addItem(mockProduct))
    act(() => result.current.addItem({ ...mockProduct, id: 2 }))
    expect(result.current.itemCount).toBe(3) // 2 + 1
  })

  it('calculates subtotal correctly', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(mockProduct)) // $25
    act(() => result.current.addItem(mockProduct)) // $25 más
    expect(result.current.subtotal).toBe(50)
  })

  // it('calculates discount correctly', () => {
  //   const { result } = renderHook(() => useCart(), { wrapper })
  //   act(() => result.current.addItem(mockProduct))
  //   act(() => result.current.updateQuantity(mockProduct.id, 5)) // Bulk discount applies
  //   expect(result.current.discount).toBe(12.5) // $125 * 10%
  // })

  // it('calculates total correctly', () => {
  //   const { result } = renderHook(() => useCart(), { wrapper })
  //   act(() => result.current.addItem(mockProduct))
  //   act(() => result.current.updateQuantity(mockProduct.id, 5)) // $125 subtotal
  //   expect(result.current.total).toBe(112.5) // $125 - $12.5
  // })

  // it('provides discount breakdown', () => {
  //   const { result } = renderHook(() => useCart(), { wrapper })
  //   act(() => result.current.addItem(mockProduct))
  //   act(() => result.current.updateQuantity(mockProduct.id, 5))
  //   const breakdown = result.current.discountBreakdown
  //   expect(breakdown).toHaveLength(1)
  //   expect(breakdown[0].name).toBe('Bulk Discount')
  //   expect(breakdown[0].amount).toBe(12.5)
  // })
})