// Define the Product type
export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
};

// Define the CartItem type
export type CartItem = {
  product: Product;
  quantity: number;
};