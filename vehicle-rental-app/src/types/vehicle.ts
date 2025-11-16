export type VehicleType = 'motor' | 'mobil';

export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  brand: string;
  year: number;
  price: number; // per hari
  priceWithDriver: number; // per hari dengan supir
  location: string;
  image: string;
  capacity: number;
  transmission: 'manual' | 'automatic';
  fuel: string;
  available: boolean;
  description: string;
  features: string[];
}

export interface Booking {
  id: string;
  vehicleId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  startDate: string;
  endDate: string;
  withDriver: boolean;
  totalDays: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}
