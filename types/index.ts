export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: CategoryType;
  tags: string[];
  inStock: boolean;
  rating: number;
}

export type CategoryType =
  | "bouquets"
  | "roses"
  | "dried"
  | "plants"
  | "wedding";

export interface Category {
  id: CategoryType;
  name: string;
  description: string;
  color: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export interface CheckoutFormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  date: string;
  time: string;
  comment: string;
}
