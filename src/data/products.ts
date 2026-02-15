import { Product, Review } from '@/types/store';

export const products: Product[] = [
  // Electronics
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 299.99,
    originalPrice: 399.99,
    category: 'Electronics',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936264888_b353cd9d.jpg',
    rating: 4.8,
    reviews: 256,
    description: 'Experience crystal-clear audio with our premium wireless headphones featuring active noise cancellation and 30-hour battery life.',
    inStock: true,
    badge: 'Best Seller',
    colors: ['Black', 'White', 'Navy']
  },
  {
    id: 2,
    name: 'Smart Watch Pro',
    price: 449.99,
    category: 'Electronics',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936264856_a792740b.jpg',
    rating: 4.6,
    reviews: 189,
    description: 'Track your fitness goals with advanced health monitoring, GPS, and seamless smartphone integration.',
    inStock: true,
    colors: ['Silver', 'Gold', 'Space Gray']
  },
  {
    id: 3,
    name: 'Portable Bluetooth Speaker',
    price: 129.99,
    originalPrice: 179.99,
    category: 'Electronics',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936266375_cb1dfb71.jpg',
    rating: 4.5,
    reviews: 342,
    description: 'Powerful 360-degree sound in a compact, waterproof design perfect for any adventure.',
    inStock: true,
    badge: 'Sale',
    colors: ['Black', 'Blue', 'Red']
  },
  {
    id: 4,
    name: 'Wireless Earbuds Elite',
    price: 199.99,
    category: 'Electronics',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936271020_8d95fcb7.png',
    rating: 4.7,
    reviews: 428,
    description: 'True wireless freedom with premium sound quality, touch controls, and all-day comfort.',
    inStock: true,
    colors: ['White', 'Black']
  },
  // Fashion
  {
    id: 5,
    name: 'Designer Leather Jacket',
    price: 389.99,
    originalPrice: 499.99,
    category: 'Fashion',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936285390_a0e69787.jpg',
    rating: 4.9,
    reviews: 167,
    description: 'Timeless style meets modern craftsmanship in this premium genuine leather jacket.',
    inStock: true,
    badge: 'New',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Brown']
  },
  {
    id: 6,
    name: 'Cashmere Sweater',
    price: 249.99,
    category: 'Fashion',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936290564_a27b71b3.png',
    rating: 4.7,
    reviews: 203,
    description: 'Luxuriously soft 100% cashmere sweater for unmatched comfort and elegance.',
    inStock: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Gray', 'Navy']
  },
  {
    id: 7,
    name: 'Premium Denim Jeans',
    price: 159.99,
    category: 'Fashion',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936290047_50eb5689.png',
    rating: 4.6,
    reviews: 512,
    description: 'Perfect fit premium denim with stretch comfort and classic styling.',
    inStock: true,
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Indigo', 'Black', 'Light Wash']
  },
  {
    id: 8,
    name: 'Silk Scarf Collection',
    price: 89.99,
    originalPrice: 129.99,
    category: 'Fashion',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936293172_1ba8482f.png',
    rating: 4.8,
    reviews: 145,
    description: 'Hand-printed silk scarf featuring exclusive artistic designs.',
    inStock: true,
    badge: 'Sale',
    colors: ['Multi', 'Blue', 'Red']
  },
  // Home & Living
  {
    id: 9,
    name: 'Modern Table Lamp',
    price: 179.99,
    category: 'Home',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936317435_dde0bdaa.png',
    rating: 4.5,
    reviews: 234,
    description: 'Sleek contemporary design with adjustable brightness and warm ambient lighting.',
    inStock: true,
    colors: ['Gold', 'Silver', 'Black']
  },
  {
    id: 10,
    name: 'Artisan Ceramic Vase',
    price: 129.99,
    category: 'Home',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936313580_37ed7338.jpg',
    rating: 4.9,
    reviews: 89,
    description: 'Handcrafted ceramic vase with unique glazed finish, perfect for any interior.',
    inStock: true,
    badge: 'Artisan',
    colors: ['White', 'Terracotta', 'Blue']
  },
  {
    id: 11,
    name: 'Luxury Throw Blanket',
    price: 199.99,
    originalPrice: 279.99,
    category: 'Home',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936318156_9d7a93ee.png',
    rating: 4.8,
    reviews: 312,
    description: 'Ultra-soft premium throw blanket for cozy evenings and stylish living spaces.',
    inStock: true,
    badge: 'Sale',
    colors: ['Ivory', 'Gray', 'Blush']
  },
  {
    id: 12,
    name: 'Minimalist Wall Clock',
    price: 89.99,
    category: 'Home',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936319515_41b4ded2.png',
    rating: 4.6,
    reviews: 178,
    description: 'Clean Scandinavian design wall clock with silent movement mechanism.',
    inStock: false,
    colors: ['White', 'Black', 'Natural']
  },
  // Sports & Outdoors
  {
    id: 13,
    name: 'Performance Running Shoes',
    price: 189.99,
    category: 'Sports',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936333944_80308a84.jpg',
    rating: 4.7,
    reviews: 567,
    description: 'Lightweight, responsive cushioning for your best performance on any terrain.',
    inStock: true,
    badge: 'Popular',
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black/White', 'Blue/Orange', 'Gray']
  },
  {
    id: 14,
    name: 'Yoga Mat Premium',
    price: 79.99,
    category: 'Sports',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936333616_d0e03d88.jpg',
    rating: 4.8,
    reviews: 423,
    description: 'Extra-thick eco-friendly yoga mat with superior grip and cushioning.',
    inStock: true,
    colors: ['Purple', 'Teal', 'Black']
  },
  {
    id: 15,
    name: 'Insulated Water Bottle',
    price: 49.99,
    originalPrice: 69.99,
    category: 'Sports',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936335323_0072690f.jpg',
    rating: 4.9,
    reviews: 892,
    description: 'Keep drinks cold for 24 hours or hot for 12 with vacuum insulation technology.',
    inStock: true,
    badge: 'Best Seller',
    colors: ['Stainless', 'Matte Black', 'Ocean Blue']
  },
  {
    id: 16,
    name: 'Fitness Resistance Bands',
    price: 39.99,
    category: 'Sports',
    image: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936335939_4d1ddc19.jpg',
    rating: 4.6,
    reviews: 634,
    description: 'Complete set of 5 resistance levels for full-body workouts anywhere.',
    inStock: true,
    colors: ['Multi-Color Set']
  }
];

export const testimonials: Review[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    avatar: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936353312_2b5e7693.png',
    rating: 5,
    comment: 'Absolutely love the quality of products! Fast shipping and excellent customer service. Will definitely be ordering again.',
    date: 'January 15, 2026'
  },
  {
    id: 2,
    name: 'Michael Chen',
    avatar: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936353798_8ba9cbbb.jpg',
    rating: 5,
    comment: 'The headphones I purchased exceeded my expectations. Premium quality at a fair price. Highly recommend this store!',
    date: 'January 22, 2026'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    avatar: 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936351346_ecb66125.jpg',
    rating: 5,
    comment: 'Best online shopping experience I\'ve had. The checkout was seamless and my items arrived beautifully packaged.',
    date: 'January 28, 2026'
  }
];

export const categories = [
  { name: 'Electronics', icon: 'laptop', count: 4 },
  { name: 'Fashion', icon: 'shirt', count: 4 },
  { name: 'Home', icon: 'home', count: 4 },
  { name: 'Sports', icon: 'dumbbell', count: 4 }
];

export const heroImage = 'https://d64gsuwffb70l.cloudfront.net/697f1521ce3f004f3bbf79d6_1769936250995_2c03accb.jpg';
