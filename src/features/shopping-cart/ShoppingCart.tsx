import React from 'react';
import { useCart } from '../../context/CartContext';
import { CartItem } from './components/CartItem';
import { CartSummary } from './components/CartSummary';

export const ShoppingCart: React.FC = () => {
  const { state, itemCount, subtotal, clearCart, updateQuantity, removeItem, discountBreakdown } = useCart();

  return (
    <div className="container mx-auto py-6 px-6">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        <span className="bg-blue-500 text-white text-sm font-semibold px-2 py-1 rounded-full">
          {itemCount} items
        </span>
      </header>

      {state.items.length === 0 ? (
        <div className="text-center text-gray-500">
          <p className="text-lg">Your cart is empty</p>
          <span className="text-4xl">🛒</span>
        </div>
      ) : (
        <div className="space-y-4">
          {state.items.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              onUpdateQuantity={(quantity) => updateQuantity(item.product.id, quantity)}
              onRemove={() => removeItem(item.product.id)}
            />
          ))}
          <CartSummary
            subtotal={subtotal}
            discount={0} // Placeholder for now
            total={subtotal} // Placeholder for now
            itemCount={itemCount}
            discountBreakdown={discountBreakdown}
          />
          <button
            className="mt-4 w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
};