// Core data types
export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parent_id?: number;
  subcategories?: Category[];
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  category_id: number;
  category?: Category;
  images: string[];
  base_price: number;
  is_new?: boolean;
  is_promotional?: boolean;
  discount_percentage?: number;
  skus: SKU[];
  created_at: string;
  updated_at: string;
}

export interface SKU {
  id: number;
  product_id: number;
  sku_code: string;
  attributes: Record<string, string>; // e.g., { color: "Hitam", size: "42" }
  price: number;
  stock: number;
  images?: string[];
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: string;
  sku_id: number;
  sku: SKU;
  product: Product;
  quantity: number;
  price: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  total: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  created_at: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ShippingAddress {
  name: string;
  address: string;
  city: string;
  postal_code: string;
  phone: string;
}

export interface Order {
  id: number;
  user_id: number;
  items: OrderItem[];
  shipping_address: ShippingAddress;
  payment_method: string;
  subtotal: number;
  shipping_cost: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  sku_id: number;
  sku: SKU;
  product: Product;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Banner {
  id: number;
  title: string;
  image: string;
  link?: string;
  is_active: boolean;
  order: number;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

