import type { CartItem } from '../types';
import { BulkDiscountStrategy } from './BulkDiscountStrategy';
import { OrderDiscountStrategy } from './OrderDiscountStrategy';

interface DiscountBreakdown {
  name: string;
  amount: number;
}

export class DiscountCalculator {
  private strategies = [new BulkDiscountStrategy(), new OrderDiscountStrategy()];

  calculate(items: CartItem[], subtotal: number): number {
    let totalDiscount = 0;

    for (const strategy of this.strategies) {
      if (strategy.isApplicable(items, subtotal)) {
        const discount = strategy.calculate(items, subtotal);
        totalDiscount += discount;
        subtotal -= discount;
      }
    }

    return totalDiscount;
  }

  getBreakdown(items: CartItem[], subtotal: number): DiscountBreakdown[] {
    const breakdown: DiscountBreakdown[] = [];

    for (const strategy of this.strategies) {
      if (strategy.isApplicable(items, subtotal)) {
        const discount = strategy.calculate(items, subtotal);
        breakdown.push({ name: strategy.name, amount: discount });
        subtotal -= discount;
      }
    }

    return breakdown;
  }
}