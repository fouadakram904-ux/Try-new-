export type AppView = 'overview' | 'supplier' | 'buyer' | 'logistics' | 'settings' | 'offers' | 'admin';

export interface Product {
  id: string;
  name: string;
  category: 'Dairy' | 'Poultry' | 'Meat' | 'Vegetables' | 'Fruits' | string;
  originalPrice: number;
  currentPrice: number;
  quantity: number;
  unit: string;
  productionDate: string;
  expiryDate: string;
  tempRequirement: number; // in Celsius
  addedDate: string;
  discountPercentage: number;
  status: 'Available' | 'Sold' | 'Expired' | 'Rerouted' | string;
  supplierId: string;
  imageUrl: string;
  description: string;
}

export interface Order {
  id: string;
  buyerId: string;
  supplierId: string;
  items: Product[];
  totalAmount: number;
  status: 'Placed' | 'In Transit' | 'Chef Verification' | 'Completed' | 'Rejected' | 'Pending Verification' | 'Delivered' | string;
  deliveryType: 'Fleet' | 'Express' | string;
  timestamp: string;
  currentTemp?: number;
}

export interface InventoryItem extends Product {
  timeToExpiry: string; // e.g. "12h", "2d"
}
