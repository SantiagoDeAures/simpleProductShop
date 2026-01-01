import React from 'react';
import type { CartItem as CartItemType } from '../../../shared/types';
import { formatPrice } from '../../../shared/utils/formatPrice';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemove }) => {
  const { product, quantity } = item;

  const handleIncrease = () => onUpdateQuantity(quantity + 1);
  const handleDecrease = () => {
    if (quantity > 1) {
      onUpdateQuantity(quantity - 1);
    }
  };

  return (
    <div className="flex items-center border p-4" data-testid="cart-item">
      <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
      <div className="ml-4 flex-1">
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="text-gray-600">{formatPrice(product.price)}</p>
      </div>
      <div className="flex items-center ml-4">
        <button
          className="px-2 py-1 border rounded"
          aria-label="Decrease quantity"
          onClick={handleDecrease}
          disabled={quantity === 1}
        >
          -
        </button>
        <span className="px-4">{quantity}</span>
        <button
          className="px-2 py-1 border rounded"
          aria-label="Increase quantity"
          onClick={handleIncrease}
        >
          +
        </button>
      </div>
      <div className="ml-4 flex items-center">
        <p className="text-gray-600">{formatPrice(product.price * quantity)}</p>
        <button
          className="ml-4 px-2 py-1 bg-red-500 text-white rounded"
          aria-label="Remove from cart"
          onClick={onRemove}
        >
          Remove
        </button>
      </div>
    </div>
  );
};