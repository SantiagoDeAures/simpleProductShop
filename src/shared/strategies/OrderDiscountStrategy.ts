import type { CartItem } from '../types';
import { businessRules } from '../constants/businessRules';

export class OrderDiscountStrategy {
  name = 'Order Discount';

  isApplicable(_items: CartItem[], subtotal: number): boolean {
    return subtotal >= businessRules.orderDiscount.threshold;
  }

  calculate(items: CartItem[], subtotal: number): number {
    if (!this.isApplicable(items, subtotal)) {
      return 0;
    }
    return subtotal * businessRules.orderDiscount.percentage;
  }
}