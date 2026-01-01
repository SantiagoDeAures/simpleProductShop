import type { CartItem } from '../types';
import { businessRules } from '../constants/businessRules';


export function calculateBulkDiscount(items: CartItem[]): number {
  const { threshold, percentage } = businessRules.bulkDiscount;

  return items.reduce((discount, item) => {
    if (item.quantity >= threshold) {
      discount += item.product.price * item.quantity * percentage;
    }
    return discount;
  }, 0);
}