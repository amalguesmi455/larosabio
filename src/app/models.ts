export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceMillimes: number | null;
  imagePath: string | null;
  isActive?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartQuoteItem extends CartItem {
  name: string;
  unitPriceMillimes: number;
  lineTotal: number;
}

export interface CartQuote {
  items: CartQuoteItem[];
  subtotal: number;
  deliveryFeeMillimes: number;
  total: number;
}

export interface Order {
  _id: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  items: Array<{ name: string; quantity: number; unitPriceMillimes: number }>;
  total: number;
  deliveryFeeMillimes: number;
  status: 'new' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface AdminProduct {
  _id: string;
  slug: string;
  name: string;
  description: string;
  priceMillimes: number | null;
  imagePath: string | null;
  isActive: boolean;
}
