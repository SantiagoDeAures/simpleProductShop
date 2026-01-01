import React from 'react';
import { formatPrice } from '../../../shared/utils/formatPrice';

interface CartSummaryProps {
    subtotal: number;
    discount: number;
    total: number;
    itemCount: number;
    discountBreakdown: { name: string; amount: number }[];
}

export const CartSummary: React.FC<CartSummaryProps> = ({
    subtotal,
    discount,
    total,
    itemCount,
    discountBreakdown,
}) => {
    const promoMessage = subtotal < 100 ? `Add ${formatPrice(100 - subtotal)} more for 15% off!` : null;

    return (
        <div className="bg-gray-50 border p-4 sticky bottom-0" data-testid="cart-summary">
            <h2 className="text-lg font-semibold">Cart Summary</h2>
            <div className="mt-2">
                <p className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                </p>
                {discountBreakdown.length > 0 && (
                    <div className="mt-2">
                        <h3 className="text-sm font-semibold">Discount Breakdown:</h3>
                        <p>{discount}</p>
                        <ul className="text-sm text-red-500">
                            {discountBreakdown.map((discount) => (
                                <li key={discount.name} className="flex justify-between">
                                    <span>{discount.name}</span>
                                    <span>-{formatPrice(discount.amount)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                )}
                <p className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                </p>
                {promoMessage && <p className="mt-2 text-sm text-gray-600">{promoMessage}</p>}

                <p>items: {itemCount} </p>

            </div>

            <button className="mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                Checkout
            </button>
        </div>
    );
};