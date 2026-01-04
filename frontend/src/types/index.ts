export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  role: 'service_provider' | 'customer' | 'admin';
  companyName?: string;
  isActive: boolean;
}

export interface Service {
  id: string;
  name: string;
  type: 'lifting' | 'mapping' | 'crop_protection' | 'photography';
  description: string;
  pricePerHour: number;
  status: 'available' | 'unavailable' | 'in_service';
  images?: string[];
  providerId: string;
}

export interface Order {
  id: string;
  customerId: string;
  serviceId: string;
  startTime: Date;
  endTime: Date;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  notes?: string;
  location?: string;
}
