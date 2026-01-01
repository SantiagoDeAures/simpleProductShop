import { vi, it, describe, expect } from 'vitest'
import React from 'react'
import { render, within } from '@testing-library/react'
import { ProductCatalog } from './ProductCatalog'
// import '@testing-library/jest-dom/extend-expect';

const products = [
    { id: 1, name: 'Product 1', price: 10, image: '/1.jpg', description: 'Desc 1' },
    { id: 2, name: 'Product 2', price: 20, image: '/2.jpg', description: 'Desc 2' },
  ]

const mockOnAdd = vi.fn()

describe('ProductCatalog', () => {
  it('renders all products', () => {
    const { container } = render(<ProductCatalog onAddToCart={mockOnAdd} products={products}/>)
    const catalog = within(container)
    expect(catalog.getByText('Product 1')).toBeInTheDocument()
    expect(catalog.getByText('Product 2')).toBeInTheDocument()
  })

  it('renders catalog title', () => {
    const { container } = render(<ProductCatalog onAddToCart={mockOnAdd} products={products}/>)
    const catalog = within(container)
    expect(catalog.getByRole('heading', { name: /products/i })).toBeInTheDocument()
  })
})