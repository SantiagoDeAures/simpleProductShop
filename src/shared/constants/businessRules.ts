export const businessRules = {
  bulkDiscount: {
    threshold: 5,      // 5+ items
    percentage: 0.1,   // 10% off
  },
  orderDiscount: {
    threshold: 100,    // $100+
    percentage: 0.15,  // 15% off
  },
  quantity: {
    min: 1,
    max: 99,
  },
} as const