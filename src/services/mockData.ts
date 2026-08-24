import { Hospital, HealthcareService, Review } from "@/types";

export const MOCK_HOSPITALS: Hospital[] = [
  {
    id: "h1",
    name: "Apollo City Center",
    address: "123 Healthcare Blvd",
    city: "Mumbai",
    state: "Maharashtra",
    zipCode: "400001",
    coordinates: { lat: 18.9322, lng: 72.8264 },
    rating: 4.8,
    reviewCount: 1245,
    facilities: ["24/7 Emergency", "ICU", "Pharmacy", "Parking"],
    priceScore: 4,
    overallScore: 9.5,
    imageUrl: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "h2",
    name: "Lifeline Diagnostics",
    address: "45 Wellness Ave",
    city: "Mumbai",
    state: "Maharashtra",
    zipCode: "400050",
    coordinates: { lat: 19.0522, lng: 72.8364 },
    rating: 4.5,
    reviewCount: 890,
    facilities: ["Advanced Imaging", "Home Collection", "Online Reports"],
    priceScore: 2,
    overallScore: 8.8,
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "h3",
    name: "Metro General Hospital",
    address: "78 Care Square",
    city: "Mumbai",
    state: "Maharashtra",
    zipCode: "400012",
    coordinates: { lat: 19.0122, lng: 72.8464 },
    rating: 4.2,
    reviewCount: 450,
    facilities: ["OPD", "Blood Bank", "Ambulance"],
    priceScore: 3,
    overallScore: 8.2,
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop",
  }
];

export const MOCK_SERVICES: HealthcareService[] = [
  {
    id: "s1",
    hospitalId: "h1",
    name: "MRI Brain",
    category: "Imaging",
    price: 8500,
    estimatedWaitTime: 45,
    availableSlots: ["2026-08-25T10:00:00Z", "2026-08-25T14:30:00Z"]
  },
  {
    id: "s2",
    hospitalId: "h2",
    name: "Complete Blood Count",
    category: "Pathology",
    price: 450,
    estimatedWaitTime: 15,
    availableSlots: ["2026-08-25T08:00:00Z", "2026-08-25T09:00:00Z"]
  },
  {
    id: "s3",
    hospitalId: "h2",
    name: "MRI Brain",
    category: "Imaging",
    price: 6000,
    estimatedWaitTime: 30,
    availableSlots: ["2026-08-25T11:00:00Z"]
  },
  {
    id: "s4",
    hospitalId: "h3",
    name: "Chest X-Ray",
    category: "Imaging",
    price: 800,
    estimatedWaitTime: 20,
    availableSlots: ["2026-08-25T09:30:00Z"]
  }
];
