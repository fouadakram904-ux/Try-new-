/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Order } from './types';

export const CATEGORY_COLORS = {
  'Dairy': 'bg-blue-500',
  'Poultry': 'bg-vibrant-500',
  'Meat': 'bg-rose-500',
  'Vegetables': 'bg-nature-500',
  'Fruits': 'bg-orange-500',
};

export const EGYPTIAN_LOCATIONS = [
  'Sadat City, Monufia',
  '6th of October City, Giza',
  'Obour City, Qalyubia',
  'Minya, Upper Egypt',
  'Gharbia, Delta',
  'Alexandria Desert Road',
  'Badr City, Cairo',
  '10th of Ramadan, Sharqia',
];

const generateMockProducts = (): Product[] => {
  const products: Product[] = [];
  
  // 1. Dairy
  const dairyItems = [
    { name: 'Juhayna Premium Full Cream Milk', brand: 'Juhayna', img: 'https://images.unsplash.com/photo-1550583724-125581f77833?auto=format&fit=crop&q=80&w=800', desc: 'Sourced from local Egyptian highlands. High protein content.', temp: 4 },
    { name: 'Domty Feta Gourmet', brand: 'Domty', img: 'https://images.unsplash.com/photo-1559564484-e48b3e040ff1?auto=format&fit=crop&q=80&w=800', desc: 'Classic Egyptian feta with a smooth texture.', temp: 5 },
    { name: 'Obour Land Creamy Spread', brand: 'Obour Land', img: 'https://images.unsplash.com/photo-1589113331629-0884bbf5215b?auto=format&fit=crop&q=80&w=800', desc: 'Perfect for morning appetizers.', temp: 4 },
  ];

  dairyItems.forEach((item, i) => {
    const prodDate = new Date(Date.now() - (Math.random() * 5 + 1) * 24 * 60 * 60 * 1000);
    products.push({
      id: `dairy-${i}`,
      name: item.name,
      category: 'Dairy',
      originalPrice: 65 + Math.random() * 20,
      currentPrice: 40 + Math.random() * 10,
      quantity: 120 + Math.floor(Math.random() * 300),
      unit: 'liters',
      productionDate: prodDate.toISOString(),
      expiryDate: new Date(prodDate.getTime() + (Math.random() * 7 + 3) * 24 * 60 * 60 * 1000).toISOString(),
      tempRequirement: item.temp,
      addedDate: new Date().toISOString(),
      discountPercentage: 38,
      status: 'Available',
      supplierId: 's1',
      imageUrl: item.img,
      description: item.desc,
    });
  });

  // 2. Poultry & Meat
  const meatPoultryItems = [
    { name: 'Koki IQF Chicken Fillet', brand: 'Koki', cat: 'Poultry', img: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=800', desc: 'Premium grade frozen fillet from Egyptian poultry farms.', temp: -18 },
    { name: 'Faragalla Angus Beef Burger', brand: 'Faragalla', cat: 'Meat', img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800', desc: 'Gourmet burger patties prepared with local spices.', temp: -18 },
    { name: 'Halwani Bros Salami', brand: 'Halwani', cat: 'Meat', img: 'https://images.unsplash.com/photo-1629713014426-10bca00fa990?auto=format&fit=crop&q=80&w=800', desc: 'Air-dried salami with traditional Egyptian curing.', temp: 5 },
  ];

  meatPoultryItems.forEach((item, i) => {
    const prodDate = new Date(Date.now() - (Math.random() * 10 + 2) * 24 * 60 * 60 * 1000);
    products.push({
      id: `meat-${i}`,
      name: item.name,
      category: item.cat,
      originalPrice: 220 + Math.random() * 150,
      currentPrice: 140 + Math.random() * 80,
      quantity: 45 + Math.floor(Math.random() * 120),
      unit: 'pack',
      productionDate: prodDate.toISOString(),
      expiryDate: new Date(prodDate.getTime() + (Math.random() * 30 + 10) * 24 * 60 * 60 * 1000).toISOString(),
      tempRequirement: item.temp,
      addedDate: new Date().toISOString(),
      discountPercentage: 42,
      status: 'Available',
      supplierId: 's2',
      imageUrl: item.img,
      description: item.desc,
    });
  });

  // 3. Fruits & Vegetables
  const produceItems = [
    { name: 'Giza Vine Tomatoes', cat: 'Vegetables', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800', desc: 'Grown in the fertile volcanic soil of Giza.', temp: 12 },
    { name: 'Alexandria Navel Oranges', cat: 'Fruits', img: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&q=80&w=800', desc: 'Juicy and sweet Egyptian oranges for fresh salads.', temp: 10 },
    { name: 'Nile Delta Baby Spinach', cat: 'Vegetables', img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800', desc: 'Hand-picked daily for maximum freshness.', temp: 4 },
  ];

  produceItems.forEach((item, i) => {
    const prodDate = new Date(Date.now() - (Math.random() * 3 + 1) * 24 * 60 * 60 * 1000);
    products.push({
      id: `produce-${i}`,
      name: item.name,
      category: item.cat,
      originalPrice: 25 + Math.random() * 20,
      currentPrice: 12 + Math.random() * 8,
      quantity: 800 + Math.floor(Math.random() * 2500),
      unit: 'kg',
      productionDate: prodDate.toISOString(),
      expiryDate: new Date(prodDate.getTime() + (Math.random() * 5 + 2) * 24 * 60 * 60 * 1000).toISOString(),
      tempRequirement: item.temp,
      addedDate: new Date().toISOString(),
      discountPercentage: 55,
      status: 'Available',
      supplierId: 's3',
      imageUrl: item.img,
      description: item.desc,
    });
  });

  return products;
};

export const MOCK_PRODUCTS: Product[] = generateMockProducts();

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord-3842',
    buyerId: 'chef_cairo_99',
    supplierId: 's1',
    items: [MOCK_PRODUCTS[0], MOCK_PRODUCTS[5]],
    totalAmount: 1450,
    status: 'In Transit',
    timestamp: '2026-04-18T14:30:00Z',
    deliveryType: 'Fleet',
  },
  {
    id: 'ord-8821',
    buyerId: 'bakery_alex_22',
    supplierId: 's3',
    items: [MOCK_PRODUCTS[22]],
    totalAmount: 890,
    status: 'Delivered',
    timestamp: '2026-04-18T10:15:00Z',
    deliveryType: '3rd Party',
  },
  {
    id: 'ord-9902',
    buyerId: 'hotel_giza_4',
    supplierId: 's2',
    items: [MOCK_PRODUCTS[12], MOCK_PRODUCTS[15]],
    totalAmount: 3240,
    status: 'Pending Verification',
    timestamp: '2026-04-18T16:45:00Z',
    deliveryType: 'Fleet',
  }
];
