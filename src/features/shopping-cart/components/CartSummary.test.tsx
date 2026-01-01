import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { CartSummary } from './CartSummary'
import { describe, it, expect } from 'vitest'

describe('CartSummary', () => {
  const emptyBreakdown: { name: string; amount: number }[] = [];

  it('renders subtotal', () => {
    const { container } = render(
      <CartSummary subtotal={100} discount={0} total={100} itemCount={3} discountBreakdown={emptyBreakdown} />
    )
    const summary = within(container)
    expect(summary.getByText('Subtotal')).toBeInTheDocument()
    expect(screen.getAllByText('$100.00')).toHaveLength(2) // subtotal y total
  })

  // it('renders discount when greater than 0', () => {
  //   const { container } = render(
  //     <CartSummary subtotal={100} discount={15} total={85} itemCount={3} discountBreakdown={emptyBreakdown} />
  //   )
  //   const summary = within(container)
  //   // expect(summary.getByText('Discount')).toBeInTheDocument()
  //   expect(summary.getByText('-$15.00')).toBeInTheDocument()
  // })

  it('hides discount when 0', () => {
    const { container } = render(
      <CartSummary subtotal={50} discount={0} total={50} itemCount={2} discountBreakdown={emptyBreakdown} />
    )
    const summary = within(container)
    expect(summary.queryByText('Discount')).not.toBeInTheDocument()
  })

  it('renders total', () => {
    const { container } = render(
      <CartSummary subtotal={100} discount={15} total={85} itemCount={3} discountBreakdown={emptyBreakdown} />
    )
    const summary = within(container)
    expect(summary.getByText('Total')).toBeInTheDocument()
    expect(summary.getByText('$85.00')).toBeInTheDocument()
  })

  it('shows promo message when subtotal < $100', () => {
    const { container } = render(
      <CartSummary subtotal={80} discount={0} total={80} itemCount={2} discountBreakdown={emptyBreakdown} />
    )
    const summary = within(container)
    expect(summary.getByText(/add \$20.00 more for 15% off/i)).toBeInTheDocument()
  })

  it('hides promo message when subtotal >= $100', () => {
    const { container } = render(
      <CartSummary subtotal={100} discount={15} total={85} itemCount={3} discountBreakdown={emptyBreakdown} />
    )
    const summary = within(container)
    expect(summary.queryByText(/add .* more for 15% off/i)).not.toBeInTheDocument()
  })

  it('renders checkout button', () => {
    const { container } = render(
      <CartSummary subtotal={100} discount={0} total={100} itemCount={3} discountBreakdown={emptyBreakdown} />
    )
    const summary = within(container)
    expect(summary.getByRole('button', { name: /checkout/i })).toBeInTheDocument()
  })

  it('renders discount breakdown', () => {
    const discountBreakdown = [
      { name: 'Bulk Discount', amount: 12.5 },
      { name: 'Order Discount', amount: 16.875 },
    ];

    const { container } = render(
      <CartSummary
        subtotal={125}
        discount={29.375}
        total={95.625}
        itemCount={5}
        discountBreakdown={discountBreakdown}
      />
    );

    const summary = within(container);
    expect(summary.getByText('Discount Breakdown:')).toBeInTheDocument();
    expect(summary.getByText('Bulk Discount')).toBeInTheDocument();
    expect(summary.getByText('-$12.50')).toBeInTheDocument();
    expect(summary.getByText('Order Discount')).toBeInTheDocument();
    expect(summary.getByText('-$16.88')).toBeInTheDocument();
  });
})