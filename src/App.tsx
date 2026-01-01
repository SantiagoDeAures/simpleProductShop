import './App.css';
import { ProductCatalog } from './features/product-catalog/components/ProductCatalog';
import { ShoppingCart } from './features/shopping-cart/ShoppingCart';
import { CartProvider, useCart } from './context/CartContext';
import { products } from './shared/data/products';
import type { Product } from './shared/types';

function Header() {
  const { itemCount } = useCart();

  return (
    <header className="bg-white shadow sticky top-0 z-10">
      <div className="container mx-auto py-4 px-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Simple Product Shop</h1>
        <div className="relative">
          <span className="material-icons text-3xl">shopping_cart</span>
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              {itemCount}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}

function App() {
  const { addItem } = useCart();

  const handleAddToCart = (product: Product) => {
    addItem(product);
  };

  return (
    <CartProvider>
      <div className="bg-gray-100 min-h-screen">
        <Header />
        <main className="container mx-auto py-6 px-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ProductCatalog onAddToCart={handleAddToCart} products={products} />
          </div>
          <div className="lg:col-span-1 sticky top-6">
            <ShoppingCart />
          </div>
        </main>
      </div>
    </CartProvider>
  );
}

export default App;
