import type { CartItem } from '../types';

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((subtotal, item) => {
    return subtotal + item.product.price * item.quantity;
  }, 0);
}