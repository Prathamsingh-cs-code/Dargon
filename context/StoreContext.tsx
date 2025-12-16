import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, User, Order } from '../types';

// Initial Data using high-quality Unsplash images that match the provided sneaker types
const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Urban Drift 997',
    price: 129.99,
    category: 'Casual',
    description: 'Timeless grey suede design with breathable mesh inserts. A staple silhouette for everyday comfort.',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80',
    sizes: [7, 8, 9, 10, 11, 12],
    featured: false,
  },
  {
    id: '2',
    name: 'Force One Blanc',
    price: 110.00,
    category: 'Street',
    description: 'The definitive white-on-white sneaker. Iconic, crisp leather construction that defines street culture.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
    sizes: [7, 8, 9, 10, 11, 12, 13],
    featured: true,
  },
  {
    id: '3',
    name: 'Harvest Corduroy Low',
    price: 135.00,
    category: 'Casual',
    description: 'Premium corduroy textures in rich earth tones. Rugged durability meets autumn vibes.',
    image: 'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=800&q=80',
    sizes: [8, 9, 10, 11],
    featured: true,
  },
  {
    id: '4',
    name: 'Night Ops Utility',
    price: 145.00,
    category: 'Street',
    description: 'Sleek black leather featuring a distinctive gum sole and utility strap for a tactical aesthetic.',
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=800&q=80',
    sizes: [8, 9, 10, 11, 12],
    featured: false,
  },
  {
    id: '5',
    name: 'Zoom Velocity Neon',
    price: 159.99,
    category: 'Running',
    description: 'High-performance runner with explosive energy return and a striking blue-green gradient.',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80',
    sizes: [7, 8, 9, 10, 11],
    featured: false,
  },
  {
    id: '6',
    name: 'Canvas Rebel High',
    price: 85.00,
    category: 'Casual',
    description: 'The original black canvas high-top. A symbol of rebellion and culture for over a century.',
    image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=800&q=80',
    sizes: [6, 7, 8, 9, 10, 11, 12],
    featured: false,
  },
  {
    id: '7',
    name: 'Navy Deck Classic',
    price: 65.00,
    category: 'Casual',
    description: 'Minimalist navy canvas deck shoe. Effortless style for the relaxed weekend warrior.',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80',
    sizes: [7, 8, 9, 10, 11],
    featured: false,
  },
  {
    id: '8',
    name: 'Pink Pulse Knit',
    price: 115.00,
    category: 'Running',
    description: 'Soft grey knit upper with energetic pink accents. Lightweight agility for your daily run.',
    image: 'https://images.unsplash.com/photo-1621315271772-28b1f3a5df87?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    sizes: [5, 6, 7, 8, 9],
    featured: false,
  },
  {
    id: '9',
    name: 'Court Legend Mid',
    price: 175.00,
    category: 'Basketball',
    description: 'Heritage basketball styling in a legendary red, white, and black leather colorway.',
    image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=800&q=80',
    sizes: [8, 9, 10, 11, 12, 13, 14],
    featured: true,
  },
  {
    id: '10',
    name: 'Shadow Tech Support',
    price: 150.00,
    category: 'Training',
    description: 'Advanced support structure in a sleek monochrome black silhouette. Tech-wear aesthetic.',
    image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=800&q=80',
    sizes: [8, 9, 10, 11],
    featured: false,
  },
  {
    id: '11',
    name: 'Prisma Bloom Walker',
    price: 95.00,
    category: 'Casual',
    description: 'Express yourself with a vibrant, multi-colored floral print design. Art for your feet.',
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80',
    sizes: [6, 7, 8, 9],
    featured: false,
  },
  {
    id: '12',
    name: 'Aero Motion 2090',
    price: 190.00,
    category: 'Running',
    description: 'Futuristic silhouette featuring translucent uppers, bold yellow accents, and next-gen air cushioning.',
    image: 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80',
    sizes: [8, 9, 10, 11, 12],
    featured: true,
  },
];

interface StoreContextType {
  user: User | null;
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  login: (email: string, name: string) => void;
  logout: () => void;
  addToCart: (product: Product, size: number) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: () => void;
  addProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Load state from local storage on mount (simple persistence)
  useEffect(() => {
    const savedCart = localStorage.getItem('dragon_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
    
    // Auto-login mock
    const savedUser = localStorage.getItem('dragon_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    localStorage.setItem('dragon_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) localStorage.setItem('dragon_user', JSON.stringify(user));
    else localStorage.removeItem('dragon_user');
  }, [user]);

  const login = (email: string, name: string) => {
    // Mock admin check
    const isAdmin = email.includes('admin');
    setUser({ id: Date.now().toString(), email, name, isAdmin });
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addToCart = (product: Product, size: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          item.cartId === existing.cartId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, cartId: `${product.id}-${size}-${Date.now()}`, selectedSize: size, quantity: 1 }];
    });
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateQuantity = (cartId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => item.cartId === cartId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const placeOrder = () => {
    const newOrder: Order = {
      id: Date.now().toString(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      date: new Date().toISOString(),
      status: 'pending'
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <StoreContext.Provider value={{
      user, products, cart, orders,
      login, logout, addToCart, removeFromCart, updateQuantity, clearCart, placeOrder,
      addProduct, deleteProduct
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};