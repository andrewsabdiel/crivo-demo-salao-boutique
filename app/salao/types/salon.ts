export type ServiceCategory = 
  | 'Cabelo & Corte' 
  | 'Alisamentos & Químicas' 
  | 'Sobrancelhas & Olhar' 
  | 'Unhas & Spa';

export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  durationMinutes: number;
  price: number;
  popular?: boolean;
}

export interface Professional {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
  /** Ponto focal do rosto no retrato (CSS object-position), para enquadrar em recortes. */
  avatarFocus: string;
  specialties: string[];
  serviceIds: string[]; // Serviços específicos que este profissional realiza
  experience: string;
  /** Formação e certificações exibidas no currículo do card. */
  education: string[];
  rating: number;
  reviewCount: number;
  availableDays: string[];
  timeSlots: string[];
}

export type ProductCategory = 
  | 'Pós-Química' 
  | 'Hidratação & Nutrição' 
  | 'Finalizadores' 
  | 'Kits Exclusivos';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  volume: string;
  rating: number;
  reviewsCount: number;
  badge: string;
  imageUrl: string;
  description: string;
  benefits: string[];
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface AppointmentData {
  professional: Professional;
  services: Service[];
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
  notes?: string;
}
