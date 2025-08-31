export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  rating: number;
  reviews: number;
  images: string[];
  badge?: string;
  inStock: boolean;
  deliveryTime: string;
  specifications: Record<string, string>;
  benefits: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ProductCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
}