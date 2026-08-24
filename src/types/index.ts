export interface Hospital {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  rating: number;
  reviewCount: number;
  facilities: string[];
  priceScore: number; // 1 to 5 (e.g. 1 = lowest price, 5 = highest)
  overallScore: number;
  imageUrl: string;
}

export interface HealthcareService {
  id: string;
  hospitalId: string;
  name: string; // e.g., "MRI", "X-Ray", "Blood Test"
  category: string; // e.g., "Imaging", "Pathology", "Consultation"
  price: number;
  estimatedWaitTime: number; // in minutes
  availableSlots: string[]; // ISO date strings
}

export interface Review {
  id: string;
  hospitalId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}
