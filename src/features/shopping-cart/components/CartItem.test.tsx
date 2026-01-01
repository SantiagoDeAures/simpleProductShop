import React from 'react'
import { render, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CartItem } from './CartItem'
import { describe, it, expect, vi, beforeEach } from 'vitest'

describe('CartItem', () => {
  const mockItem = {
    product: { id: 1, name: 'Test Product', price: 25, image: '/test.jpg', description: 'Test' },
    quantity: 2,
  }
  const mockOnUpdate = vi.fn()
  const mockOnRemove = vi.fn()

  beforeEach(() => vi.clearAllMocks())

  it('renders product name and price', () => {
    const { container } = render(<CartItem item={mockItem} onUpdateQuantity={mockOnUpdate} onRemove={mockOnRemove} />)
    const item = within(container)
    expect(item.getByText('Test Product')).toBeInTheDocument()
    expect(item.getByText('$25.00')).toBeInTheDocument()
  })

  it('renders quantity', () => {
    const { container } = render(<CartItem item={mockItem} onUpdateQuantity={mockOnUpdate} onRemove={mockOnRemove} />)
    const item = within(container)
    expect(item.getByText('2')).toBeInTheDocument()
  })

  it('renders subtotal (price × quantity)', () => {
    const { container } = render(<CartItem item={mockItem} onUpdateQuantity={mockOnUpdate} onRemove={mockOnRemove} />)
    const item = within(container)
    expect(item.getByText('$50.00')).toBeInTheDocument()
  })

  it('calls onUpdateQuantity with incremented value when + clicked', async () => {
    const user = userEvent.setup()
    const { container } = render(<CartItem item={mockItem} onUpdateQuantity={mockOnUpdate} onRemove={mockOnRemove} />)
    const item = within(container)
    await user.click(item.getByRole('button', { name: /increase/i }))
    expect(mockOnUpdate).toHaveBeenCalledWith(3)
  })

  it('calls onUpdateQuantity with decremented value when - clicked', async () => {
    const user = userEvent.setup()
    const { container } = render(<CartItem item={mockItem} onUpdateQuantity={mockOnUpdate} onRemove={mockOnRemove} />)
    const item = within(container)
    await user.click(item.getByRole('button', { name: /decrease/i }))
    expect(mockOnUpdate).toHaveBeenCalledWith(1)
  })

  it('disables - button when quantity is 1', () => {
    const { container } = render(<CartItem item={{ ...mockItem, quantity: 1 }} onUpdateQuantity={mockOnUpdate} onRemove={mockOnRemove} />)
    const item = within(container)
    expect(item.getByRole('button', { name: /decrease/i })).toBeDisabled()
  })

  it('calls onRemove when remove button clicked', async () => {
    const user = userEvent.setup()
    const { container } = render(<CartItem item={mockItem} onUpdateQuantity={mockOnUpdate} onRemove={mockOnRemove} />)
    const item = within(container)
    await user.click(item.getByRole('button', { name: /remove/i }))
    expect(mockOnRemove).toHaveBeenCalled()
  })
})