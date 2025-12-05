import { Promo } from './types';

export const APP_NAME = "PromoGenie";

export const MOCK_PROMOS: Promo[] = [
  {
    id: 'p1',
    title: '50% Off First Pizza Order',
    description: 'Get half off your first artisan pizza delivery. Valid for new customers only.',
    code: 'PIZZA50',
    discount: '50% OFF',
    category: 'Food',
    expiry: '2024-12-31',
    color: 'bg-orange-500'
  },
  {
    id: 'p2',
    title: 'Free Shipping on Electronics',
    description: 'No minimum spend. Free next-day shipping on all laptops and accessories.',
    code: 'FREESHIP24',
    discount: 'Free Shipping',
    category: 'Shopping',
    expiry: '2024-11-15',
    color: 'bg-blue-500'
  },
  {
    id: 'p3',
    title: 'Weekend Getaway Deal',
    description: 'Save $100 on hotel bookings over $500 this weekend.',
    code: 'TRAVEL100',
    discount: '$100 OFF',
    category: 'Travel',
    expiry: '2024-10-30',
    color: 'bg-emerald-500'
  },
  {
    id: 'p4',
    title: 'Premium Streaming - 1 Month Free',
    description: 'Try our premium movie streaming service completely free for 30 days.',
    code: 'STREAMFREE',
    discount: '1 Month Free',
    category: 'Entertainment',
    expiry: '2025-01-01',
    color: 'bg-purple-500'
  },
  {
    id: 'p5',
    title: 'Ride Share Discount',
    description: '20% off your next 5 rides to the airport.',
    code: 'RIDE20',
    discount: '20% OFF',
    category: 'Services',
    expiry: '2024-12-01',
    color: 'bg-yellow-500'
  },
  {
    id: 'p6',
    title: 'Burger Bonanza',
    description: 'Buy one get one free on all gourmet burgers every Tuesday.',
    code: 'BOGOBURGER',
    discount: 'BOGO',
    category: 'Food',
    expiry: '2024-11-30',
    color: 'bg-orange-600'
  },
  {
    id: 'p7',
    title: 'Tech Bundle Save',
    description: 'Extra 10% off when you buy a Phone and Earbuds together.',
    code: 'TECHBUNDLE',
    discount: '10% OFF',
    category: 'Shopping',
    expiry: '2024-12-15',
    color: 'bg-blue-600'
  }
];