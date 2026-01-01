import React from 'react';
import { render, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductCard } from './ProductCard';
import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('ProductCard', () => {
  const mockProduct = {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    image: 'https://picsum.photos/200',
    description: 'This headphones are great!'
  };
  const mockOnAdd = vi.fn();

  beforeEach(() => vi.clearAllMocks());

  it('renders product name', () => {
    const { container } = render(<ProductCard product={mockProduct} onAddToCart={mockOnAdd} />)
    const card = within(container)
    expect(card.getByText('Wireless Headphones')).toBeInTheDocument();
  });

  it('renders formatted price', () => {
    const { container } = render(<ProductCard product={mockProduct} onAddToCart={mockOnAdd} />)
    const card = within(container)
    expect(card.getByText('$79.99')).toBeInTheDocument();
  });

  it('calls onAddToCart when button clicked', async () => {
    const { container } = render(<ProductCard product={mockProduct} onAddToCart={mockOnAdd} />)
    const card = within(container)
    const user = userEvent.setup();
    await user.click(card.getByRole('button', { name: /Add to Cart/i }));
    expect(mockOnAdd).toHaveBeenCalledWith(mockProduct);
  });

  it('displays feedback when product is added', async () => {
    const { container } = render(<ProductCard product={mockProduct} onAddToCart={mockOnAdd} />);
    const user = userEvent.setup();
    const card = within(container)
    const addButton = card.getByRole('button', { name: /Add to Cart/i });
    await user.click(addButton);

    expect(mockOnAdd).toHaveBeenCalledWith(mockProduct);
    expect(card.getByRole('button', { name: /Added!/i })).toBeInTheDocument();

    // Wait for the feedback to disappear
    await new Promise((resolve) => setTimeout(resolve, 1500));
    expect(card.getByRole('button', { name: /Add to Cart/i })).toBeInTheDocument();
  });
});