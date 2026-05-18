import { Product } from "../../models/product";


export const products: Product[] = [

  {
    id: 1,
    title: 'Wireless Earbuds',
    price: 99,
    images: [
      'https://i.imgur.com/yVeIeDa.png'
    ],
    rating: 4,
    stock: 12,
    category: 'Electronics',
    brand: 'IPXA',
    description: 'Wireless earbuds with premium sound quality.',
    discountPercentage: 10
  },

  {
    id: 2,
    title: 'Airpods Max',
    price: 549,
    images: [
      'https://i.imgur.com/8zjM5oo.png'
    ],
    rating: 5,
    stock: 0,
    category: 'Electronics',
    brand: 'Apple',
    description: 'Airpods Max with high quality sound.',
    discountPercentage: 15
  },

  {
    id: 3,
    title: 'Bose Headphones',
    price: 289,
    images: [
      'https://i.imgur.com/u6p7B2F.png'
    ],
    rating: 4,
    stock: 8,
    category: 'Electronics',
    brand: 'Bose',
    description: 'Noise cancelling headphones.',
  },

  {
    id: 4,
    title: 'VIVEFOX Headphones',
    price: 39,
    images: [
      'https://i.imgur.com/lt4F6Hk.png'
    ],
    rating: 5,
    stock: 20,
    category: 'Electronics',
    brand: 'VIVEFOX',
    description: 'Budget wireless headphones.',
  }

];
