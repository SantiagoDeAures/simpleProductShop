import type { CartItem } from '../types';
import { businessRules } from '../constants/businessRules';

export class BulkDiscountStrategy {
  name = 'Bulk Discount';

  isApplicable(items: CartItem[]): boolean {
    return items.some(item => item.quantity >= businessRules.bulkDiscount.threshold);
  }

  calculate(items: CartItem[]): number {
    const discountableSubtotal = items
      .filter(item => item.quantity >= businessRules.bulkDiscount.threshold)
      .reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return discountableSubtotal * businessRules.bulkDiscount.percentage;
  }
}