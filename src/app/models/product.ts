export interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
  rating: number;
  stock: number;
  category: string;
  brand: string;
  description: string;
  discountPercentage?: number;
}
