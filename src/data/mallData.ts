import { Shop, Offer, Category, Floor } from '@/types/mall';

export const initialShops: Shop[] = [
  { id: '1', name: 'Reliance Digital', category: 'electronics', floor: 1, description: 'Latest electronics and gadgets', image: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=400', timing: '10:00 AM - 10:00 PM', contact: '+91 98765 43210' },
  { id: '2', name: 'Shoppers Stop', category: 'fashion', floor: 2, description: 'Premium fashion and accessories', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400', timing: '10:00 AM - 10:00 PM', contact: '+91 98765 43211' },
  { id: '3', name: 'PVR Cinemas', category: 'cinema', floor: 4, description: 'Multiplex with 8 screens', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400', timing: '9:00 AM - 12:00 AM', contact: '+91 98765 43212' },
  { id: '4', name: 'Haldirams', category: 'food', floor: 3, description: 'Traditional Indian sweets and snacks', image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400', timing: '10:00 AM - 10:00 PM', contact: '+91 98765 43213' },
  { id: '5', name: 'Croma', category: 'electronics', floor: 1, description: 'Electronics and home appliances', image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=400', timing: '10:00 AM - 9:30 PM', contact: '+91 98765 43214' },
  { id: '6', name: 'Westside', category: 'fashion', floor: 2, description: 'Trendy clothing for all ages', image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400', timing: '10:00 AM - 10:00 PM', contact: '+91 98765 43215' },
  { id: '7', name: 'McDonald\'s', category: 'food', floor: 3, description: 'Fast food restaurant', image: 'https://images.unsplash.com/photo-1619454016518-697bc231e7cb?w=400', timing: '10:00 AM - 11:00 PM', contact: '+91 98765 43216' },
  { id: '8', name: 'Hamleys', category: 'kids', floor: 2, description: 'World famous toy store', image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400', timing: '10:00 AM - 9:00 PM', contact: '+91 98765 43217' },
];

export const initialOffers: Offer[] = [
  { id: '1', title: 'Diwali Dhamaka Sale', description: 'Up to 50% off on electronics', shopId: '1', discount: '50%', validTill: '2024-11-15', image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=400' },
  { id: '2', title: 'Fashion Week Special', description: 'Buy 2 Get 1 Free on all apparel', shopId: '2', discount: 'B2G1', validTill: '2024-12-31', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400' },
  { id: '3', title: 'Movie Monday', description: 'Flat ₹99 tickets every Monday', shopId: '3', discount: '₹99', validTill: '2024-12-31', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400' },
  { id: '4', title: 'Sweet Treats', description: '20% off on all sweets', shopId: '4', discount: '20%', validTill: '2024-11-30', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400' },
];

export const initialCategories: Category[] = [
  { id: 'electronics', name: 'Electronics', icon: '📱', color: 'hsl(16, 85%, 55%)' },
  { id: 'fashion', name: 'Fashion', icon: '👗', color: 'hsl(175, 60%, 35%)' },
  { id: 'food', name: 'Food Court', icon: '🍔', color: 'hsl(42, 90%, 55%)' },
  { id: 'cinema', name: 'Cinema', icon: '🎬', color: 'hsl(280, 70%, 50%)' },
  { id: 'kids', name: 'Kids Zone', icon: '🧸', color: 'hsl(340, 75%, 55%)' },
  { id: 'beauty', name: 'Beauty', icon: '💄', color: 'hsl(320, 70%, 50%)' },
];

export const initialFloors: Floor[] = [
  { id: 1, name: 'Ground Floor', description: 'Electronics & Gadgets Hub', shops: ['1', '5'] },
  { id: 2, name: 'First Floor', description: 'Fashion & Kids Paradise', shops: ['2', '6', '8'] },
  { id: 3, name: 'Second Floor', description: 'Food Court & Restaurants', shops: ['4', '7'] },
  { id: 4, name: 'Third Floor', description: 'Entertainment Zone', shops: ['3'] },
];
