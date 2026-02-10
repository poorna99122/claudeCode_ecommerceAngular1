import { Product } from '../models/product.model';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones Pro',
    category: 'Audio',
    price: 149.99,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=60',
    rating: 4.7,
    description: 'Noise-cancelling over-ear headphones with 30-hour battery life.',
    inStock: true
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    category: 'Wearables',
    price: 99.0,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=60',
    rating: 4.5,
    description: 'Track heart rate, workouts, and sleep with weekly health insights.',
    inStock: true
  },
  {
    id: 3,
    name: 'Minimalist Desk Lamp',
    category: 'Home',
    price: 39.5,
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=60',
    rating: 4.2,
    description: 'Dimmable LED desk lamp with touch controls and USB charging.',
    inStock: false
  },
  {
    id: 4,
    name: 'Eco Backpack 22L',
    category: 'Accessories',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=60',
    rating: 4.8,
    description: 'Water-resistant backpack made from recycled materials.',
    inStock: true
  }
];
