export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  sizes: number[];
  featured?: boolean;
}

export interface CartItem extends Product {
  cartId: string;
  selectedSize: number;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'pending' | 'shipped';
}

export enum AuthStatus {
  IDLE = 'IDLE',
  AUTHENTICATED = 'AUTHENTICATED',
  GUEST = 'GUEST'
}