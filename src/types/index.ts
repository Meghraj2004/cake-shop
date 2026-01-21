import { Timestamp } from 'firebase/firestore';

export interface Cake {
  id: string;
  name: string;
  description: string;
  category: CakeCategory;
  basePrice?: number;
  images: string[]; // Array of base64 encoded WebP images
  flavors: string[];
  sizes: string[];
  isAvailable: boolean;
  preparationTime: number; // in minutes
  tags: string[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
  inquiryCount: number;
}

export type CakeCategory = 'Birthday' | 'Wedding' | 'Anniversary' | 'Custom' | 'Special';

export interface CakeFormData {
  name: string;
  description: string;
  category: CakeCategory;
  basePrice?: number;
  images: string[]; // Array of base64 images
  flavors: string[];
  sizes: string[];
  isAvailable: boolean;
  preparationTime: number;
  tags: string[];
}

export interface Inquiry {
  id: string;
  cakeId: string;
  cakeName: string;
  timestamp: Timestamp;
  userAgent?: string;
  source: 'whatsapp_button';
}

export interface Settings {
  id: 'business_info';
  businessName: string;
  whatsappNumber: string; // Format: "919876543210"
  email: string;
  address: string;
  openingHours: string;
  socialMedia: {
    instagram?: string;
    facebook?: string;
  };
}

export interface InquiryStats {
  totalInquiries: number;
  thisMonth: number;
  thisWeek: number;
  mostInquired: Array<{
    cakeId: string;
    cakeName: string;
    count: number;
  }>;
}

export interface CakeFilters {
  category?: CakeCategory;
  isAvailable?: boolean;
  searchTerm?: string;
}

export interface InquiryFilters {
  cakeId?: string;
  startDate?: Date;
  endDate?: Date;
}
