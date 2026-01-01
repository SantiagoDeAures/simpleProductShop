import React from 'react';
import { ProductCard } from './ProductCard';
import type { Product } from '../../../shared/types/index';
interface ProductCatalogProps {
    products: Product[]
    onAddToCart: (product: Product) => void;
}
export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onAddToCart, products }) => {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => (<ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />))}
            </div>
        </div>);
};