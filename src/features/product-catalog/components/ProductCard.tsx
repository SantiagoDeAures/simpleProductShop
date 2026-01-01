import React, { useState } from 'react';
import type { Product } from '../../../shared/types';
import { formatPrice } from '../../../shared/utils/formatPrice';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [status, setStatus] = useState<'idle' | 'added'>('idle');

  const handleAddToCart = () => {
    onAddToCart(product);
    setStatus('added');
    setTimeout(() => setStatus('idle'), 1500);
  };

  return (
    <div className="shadow-lg p-4 rounded-lg" data-testid="product-card">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded" />
      <h2 className="text-lg font-semibold mt-2">{product.name}</h2>
      <p className="text-gray-500 text-sm mt-1 truncate">{product.description}</p>
      <p className="text-gray-600">{formatPrice(product.price)}</p>
      <button
        className={`mt-4 py-2 px-4 rounded ${
          status === 'added' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white hover:bg-blue-600'
        }`}
        onClick={handleAddToCart}
        disabled={status === 'added'}
      >
        {status === 'added' ? 'Added!' : 'Add to Cart'}
      </button>
    </div>
  );
};