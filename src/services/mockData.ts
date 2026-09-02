import { Hospital, HealthcareService } from "@/types";

export const MOCK_HOSPITALS: Hospital[] = [
  {
    "id": "h1",
    "name": "Apollo City Center",
    "address": "201 Healthcare Blvd, Mumbai",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001",
    "coordinates": {
      "lat": 18.9644,
      "lng": 72.8563
    },
    "rating": 4.3,
    "reviewCount": 1699,
    "facilities": [
      "Home Collection",
      "OPD",
      "Pharmacy",
      "Cafeteria",
      "Online Reports",
      "Parking",
      "Blood Bank"
    ],
    "priceScore": 3,
    "overallScore": 9.1,
    "imageUrl": "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h2",
    "name": "Lifeline Diagnostics",
    "address": "455 Healthcare Blvd, Delhi",
    "city": "Delhi",
    "state": "Delhi",
    "zipCode": "400003",
    "coordinates": {
      "lat": 28.6808,
      "lng": 77.126
    },
    "rating": 4,
    "reviewCount": 1733,
    "facilities": [
      "Advanced Imaging",
      "OPD",
      "WiFi",
      "Blood Bank"
    ],
    "priceScore": 5,
    "overallScore": 9.3,
    "imageUrl": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h3",
    "name": "Metro General Hospital",
    "address": "163 Healthcare Blvd, Bangalore",
    "city": "Bangalore",
    "state": "Karnataka",
    "zipCode": "400002",
    "coordinates": {
      "lat": 13.0544,
      "lng": 77.6728
    },
    "rating": 4.5,
    "reviewCount": 1738,
    "facilities": [
      "ICU",
      "24/7 Emergency",
      "OPD"
    ],
    "priceScore": 3,
    "overallScore": 7.8,
    "imageUrl": "https://images.unsplash.com/photo-1551076805-e1869043e560?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h4",
    "name": "Sunrise Health Clinic",
    "address": "689 Healthcare Blvd, Hyderabad",
    "city": "Hyderabad",
    "state": "Telangana",
    "zipCode": "400005",
    "coordinates": {
      "lat": 17.3441,
      "lng": 78.5242
    },
    "rating": 3.5,
    "reviewCount": 2381,
    "facilities": [
      "WiFi",
      "ICU",
      "OPD",
      "Ambulance"
    ],
    "priceScore": 5,
    "overallScore": 7.6,
    "imageUrl": "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h5",
    "name": "CareWell Multi-Specialty",
    "address": "88 Healthcare Blvd, Pune",
    "city": "Pune",
    "state": "Maharashtra",
    "zipCode": "400003",
    "coordinates": {
      "lat": 18.3719,
      "lng": 73.7081
    },
    "rating": 4.2,
    "reviewCount": 2332,
    "facilities": [
      "24/7 Emergency",
      "WiFi",
      "OPD"
    ],
    "priceScore": 5,
    "overallScore": 8.1,
    "imageUrl": "https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h6",
    "name": "Fortis Health Network",
    "address": "178 Healthcare Blvd, Surat",
    "city": "Surat",
    "state": "Gujarat",
    "zipCode": "400006",
    "coordinates": {
      "lat": 21.2213,
      "lng": 72.8969
    },
    "rating": 4.8,
    "reviewCount": 920,
    "facilities": [
      "24/7 Emergency",
      "ICU",
      "Pharmacy",
      "OPD",
      "Online Reports"
    ],
    "priceScore": 5,
    "overallScore": 8,
    "imageUrl": "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h7",
    "name": "Max Super Specialty",
    "address": "561 Healthcare Blvd, Ahmedabad",
    "city": "Ahmedabad",
    "state": "Gujarat",
    "zipCode": "400007",
    "coordinates": {
      "lat": 23.1598,
      "lng": 72.485
    },
    "rating": 4.7,
    "reviewCount": 502,
    "facilities": [
      "Pharmacy",
      "ICU",
      "Online Reports",
      "Blood Bank",
      "OPD"
    ],
    "priceScore": 3,
    "overallScore": 9.8,
    "imageUrl": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h8",
    "name": "CityCare Medical Center",
    "address": "691 Healthcare Blvd, Jaipur",
    "city": "Jaipur",
    "state": "Rajasthan",
    "zipCode": "400006",
    "coordinates": {
      "lat": 26.931,
      "lng": 75.9237
    },
    "rating": 4.8,
    "reviewCount": 2660,
    "facilities": [
      "Blood Bank",
      "OPD",
      "Advanced Imaging",
      "Cafeteria"
    ],
    "priceScore": 5,
    "overallScore": 9,
    "imageUrl": "https://images.unsplash.com/photo-1551076805-e1869043e560?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h9",
    "name": "Global Hospitals",
    "address": "43 Healthcare Blvd, Chennai",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "zipCode": "400000",
    "coordinates": {
      "lat": 13.1875,
      "lng": 80.1366
    },
    "rating": 4.3,
    "reviewCount": 1501,
    "facilities": [
      "Online Reports",
      "Blood Bank",
      "ICU"
    ],
    "priceScore": 4,
    "overallScore": 8.7,
    "imageUrl": "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h10",
    "name": "Pioneer Diagnostics",
    "address": "255 Healthcare Blvd, Kolkata",
    "city": "Kolkata",
    "state": "West Bengal",
    "zipCode": "400003",
    "coordinates": {
      "lat": 22.5048,
      "lng": 88.2261
    },
    "rating": 4.3,
    "reviewCount": 104,
    "facilities": [
      "Home Collection",
      "Blood Bank",
      "24/7 Emergency",
      "Pharmacy",
      "OPD",
      "Ambulance",
      "ICU"
    ],
    "priceScore": 2,
    "overallScore": 9.6,
    "imageUrl": "https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h11",
    "name": "Star Health Institute",
    "address": "726 Healthcare Blvd, Mumbai",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001",
    "coordinates": {
      "lat": 19.0486,
      "lng": 72.9453
    },
    "rating": 4.6,
    "reviewCount": 2341,
    "facilities": [
      "ICU",
      "24/7 Emergency",
      "Cafeteria",
      "OPD",
      "WiFi",
      "Parking",
      "Blood Bank"
    ],
    "priceScore": 3,
    "overallScore": 7.5,
    "imageUrl": "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h12",
    "name": "Unity Hospital",
    "address": "842 Healthcare Blvd, Delhi",
    "city": "Delhi",
    "state": "Delhi",
    "zipCode": "400001",
    "coordinates": {
      "lat": 28.5945,
      "lng": 77.0686
    },
    "rating": 3.7,
    "reviewCount": 628,
    "facilities": [
      "Ambulance",
      "24/7 Emergency",
      "Home Collection",
      "Cafeteria"
    ],
    "priceScore": 5,
    "overallScore": 8.6,
    "imageUrl": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h13",
    "name": "Narayana Health",
    "address": "866 Healthcare Blvd, Bangalore",
    "city": "Bangalore",
    "state": "Karnataka",
    "zipCode": "400001",
    "coordinates": {
      "lat": 12.8781,
      "lng": 77.6357
    },
    "rating": 4.1,
    "reviewCount": 527,
    "facilities": [
      "WiFi",
      "OPD",
      "Advanced Imaging"
    ],
    "priceScore": 5,
    "overallScore": 9.4,
    "imageUrl": "https://images.unsplash.com/photo-1551076805-e1869043e560?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h14",
    "name": "Manipal Hospital",
    "address": "61 Healthcare Blvd, Hyderabad",
    "city": "Hyderabad",
    "state": "Telangana",
    "zipCode": "400005",
    "coordinates": {
      "lat": 17.2388,
      "lng": 78.5805
    },
    "rating": 4.2,
    "reviewCount": 1417,
    "facilities": [
      "24/7 Emergency",
      "WiFi",
      "ICU",
      "Blood Bank",
      "Cafeteria",
      "Parking"
    ],
    "priceScore": 2,
    "overallScore": 9,
    "imageUrl": "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h15",
    "name": "Medanta The Medicity",
    "address": "107 Healthcare Blvd, Pune",
    "city": "Pune",
    "state": "Maharashtra",
    "zipCode": "400006",
    "coordinates": {
      "lat": 18.632,
      "lng": 73.8322
    },
    "rating": 4,
    "reviewCount": 679,
    "facilities": [
      "Pharmacy",
      "ICU",
      "24/7 Emergency"
    ],
    "priceScore": 3,
    "overallScore": 7.2,
    "imageUrl": "https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h16",
    "name": "Kokilaben Dhirubhai Ambani Hospital",
    "address": "463 Healthcare Blvd, Surat",
    "city": "Surat",
    "state": "Gujarat",
    "zipCode": "400007",
    "coordinates": {
      "lat": 21.2848,
      "lng": 72.8956
    },
    "rating": 3.9,
    "reviewCount": 2474,
    "facilities": [
      "OPD",
      "24/7 Emergency",
      "Ambulance",
      "Advanced Imaging",
      "Online Reports"
    ],
    "priceScore": 1,
    "overallScore": 7.7,
    "imageUrl": "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h17",
    "name": "Breach Candy Hospital",
    "address": "582 Healthcare Blvd, Ahmedabad",
    "city": "Ahmedabad",
    "state": "Gujarat",
    "zipCode": "400001",
    "coordinates": {
      "lat": 23.0427,
      "lng": 72.6713
    },
    "rating": 4.6,
    "reviewCount": 1972,
    "facilities": [
      "Home Collection",
      "24/7 Emergency",
      "Pharmacy",
      "Online Reports"
    ],
    "priceScore": 4,
    "overallScore": 8.4,
    "imageUrl": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h18",
    "name": "Hinduja Hospital",
    "address": "435 Healthcare Blvd, Jaipur",
    "city": "Jaipur",
    "state": "Rajasthan",
    "zipCode": "400000",
    "coordinates": {
      "lat": 26.7963,
      "lng": 75.729
    },
    "rating": 4.7,
    "reviewCount": 1612,
    "facilities": [
      "Pharmacy",
      "Parking",
      "24/7 Emergency",
      "Ambulance"
    ],
    "priceScore": 3,
    "overallScore": 8.1,
    "imageUrl": "https://images.unsplash.com/photo-1551076805-e1869043e560?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h19",
    "name": "Lilavati Hospital",
    "address": "431 Healthcare Blvd, Chennai",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "zipCode": "400002",
    "coordinates": {
      "lat": 12.9585,
      "lng": 80.2877
    },
    "rating": 3.7,
    "reviewCount": 2412,
    "facilities": [
      "Parking",
      "WiFi",
      "ICU"
    ],
    "priceScore": 5,
    "overallScore": 7.7,
    "imageUrl": "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h20",
    "name": "Hiranandani Hospital",
    "address": "660 Healthcare Blvd, Kolkata",
    "city": "Kolkata",
    "state": "West Bengal",
    "zipCode": "400006",
    "coordinates": {
      "lat": 22.7175,
      "lng": 88.3505
    },
    "rating": 3.5,
    "reviewCount": 2186,
    "facilities": [
      "OPD",
      "Ambulance",
      "Parking",
      "Blood Bank"
    ],
    "priceScore": 3,
    "overallScore": 8.1,
    "imageUrl": "https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h21",
    "name": "Wockhardt Hospital",
    "address": "28 Healthcare Blvd, Mumbai",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400003",
    "coordinates": {
      "lat": 19.1815,
      "lng": 72.7797
    },
    "rating": 4.7,
    "reviewCount": 2911,
    "facilities": [
      "Home Collection",
      "ICU",
      "OPD",
      "WiFi"
    ],
    "priceScore": 5,
    "overallScore": 9.5,
    "imageUrl": "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h22",
    "name": "Columbia Asia Hospital",
    "address": "437 Healthcare Blvd, Delhi",
    "city": "Delhi",
    "state": "Delhi",
    "zipCode": "400001",
    "coordinates": {
      "lat": 28.6732,
      "lng": 77.0515
    },
    "rating": 4.2,
    "reviewCount": 552,
    "facilities": [
      "24/7 Emergency",
      "OPD",
      "ICU",
      "Cafeteria",
      "Advanced Imaging",
      "Pharmacy"
    ],
    "priceScore": 2,
    "overallScore": 8.2,
    "imageUrl": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h23",
    "name": "Aster CMI",
    "address": "498 Healthcare Blvd, Bangalore",
    "city": "Bangalore",
    "state": "Karnataka",
    "zipCode": "400002",
    "coordinates": {
      "lat": 13.0096,
      "lng": 77.74
    },
    "rating": 4.1,
    "reviewCount": 2923,
    "facilities": [
      "24/7 Emergency",
      "OPD",
      "ICU",
      "Home Collection",
      "Advanced Imaging",
      "WiFi",
      "Online Reports"
    ],
    "priceScore": 3,
    "overallScore": 7.4,
    "imageUrl": "https://images.unsplash.com/photo-1551076805-e1869043e560?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h24",
    "name": "KIMS Hospital",
    "address": "435 Healthcare Blvd, Hyderabad",
    "city": "Hyderabad",
    "state": "Telangana",
    "zipCode": "400004",
    "coordinates": {
      "lat": 17.2889,
      "lng": 78.3888
    },
    "rating": 4.8,
    "reviewCount": 389,
    "facilities": [
      "Parking",
      "Pharmacy",
      "ICU"
    ],
    "priceScore": 1,
    "overallScore": 8.7,
    "imageUrl": "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop"
  },
  {
    "id": "h25",
    "name": "Yashoda Hospitals",
    "address": "185 Healthcare Blvd, Pune",
    "city": "Pune",
    "state": "Maharashtra",
    "zipCode": "400003",
    "coordinates": {
      "lat": 18.6387,
      "lng": 74.0007
    },
    "rating": 4.6,
    "reviewCount": 1711,
    "facilities": [
      "OPD",
      "Advanced Imaging",
      "Blood Bank",
      "ICU",
      "24/7 Emergency",
      "Pharmacy",
      "Parking"
    ],
    "priceScore": 3,
    "overallScore": 7.7,
    "imageUrl": "https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=800&auto=format&fit=crop"
  }
];

export const MOCK_SERVICES: HealthcareService[] = [
  {
    "id": "s1",
    "hospitalId": "h1",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 830,
    "estimatedWaitTime": 39,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s2",
    "hospitalId": "h1",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1030,
    "estimatedWaitTime": 74,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s3",
    "hospitalId": "h1",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 690,
    "estimatedWaitTime": 54,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s4",
    "hospitalId": "h1",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2610,
    "estimatedWaitTime": 82,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s5",
    "hospitalId": "h1",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 410,
    "estimatedWaitTime": 43,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s6",
    "hospitalId": "h1",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 950,
    "estimatedWaitTime": 96,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s7",
    "hospitalId": "h1",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 590,
    "estimatedWaitTime": 50,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s8",
    "hospitalId": "h1",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1150,
    "estimatedWaitTime": 97,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s9",
    "hospitalId": "h1",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 18310,
    "estimatedWaitTime": 80,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s10",
    "hospitalId": "h1",
    "name": "Routine Urine Test",
    "category": "Pathology",
    "price": 190,
    "estimatedWaitTime": 17,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s11",
    "hospitalId": "h1",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 790,
    "estimatedWaitTime": 112,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s12",
    "hospitalId": "h2",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 480,
    "estimatedWaitTime": 10,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s13",
    "hospitalId": "h2",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 720,
    "estimatedWaitTime": 117,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s14",
    "hospitalId": "h2",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1720,
    "estimatedWaitTime": 49,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s15",
    "hospitalId": "h2",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 8990,
    "estimatedWaitTime": 20,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s16",
    "hospitalId": "h2",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 630,
    "estimatedWaitTime": 50,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s17",
    "hospitalId": "h2",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 440,
    "estimatedWaitTime": 39,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s18",
    "hospitalId": "h2",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 900,
    "estimatedWaitTime": 30,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s19",
    "hospitalId": "h2",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 530,
    "estimatedWaitTime": 58,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s20",
    "hospitalId": "h2",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1190,
    "estimatedWaitTime": 44,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s21",
    "hospitalId": "h2",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 1050,
    "estimatedWaitTime": 69,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s22",
    "hospitalId": "h2",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1650,
    "estimatedWaitTime": 9,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s23",
    "hospitalId": "h2",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 5680,
    "estimatedWaitTime": 44,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s24",
    "hospitalId": "h2",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 19910,
    "estimatedWaitTime": 73,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s25",
    "hospitalId": "h2",
    "name": "Neurology Consultation",
    "category": "Consultation",
    "price": 1050,
    "estimatedWaitTime": 51,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s26",
    "hospitalId": "h2",
    "name": "Kidney Function Test (KFT)",
    "category": "Pathology",
    "price": 790,
    "estimatedWaitTime": 30,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s27",
    "hospitalId": "h2",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2450,
    "estimatedWaitTime": 106,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s28",
    "hospitalId": "h2",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 680,
    "estimatedWaitTime": 64,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s29",
    "hospitalId": "h2",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 550,
    "estimatedWaitTime": 38,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s30",
    "hospitalId": "h2",
    "name": "CT Scan Head",
    "category": "Imaging",
    "price": 4140,
    "estimatedWaitTime": 30,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s31",
    "hospitalId": "h3",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 6910,
    "estimatedWaitTime": 116,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s32",
    "hospitalId": "h3",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 720,
    "estimatedWaitTime": 106,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s33",
    "hospitalId": "h3",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 470,
    "estimatedWaitTime": 70,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s34",
    "hospitalId": "h3",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1650,
    "estimatedWaitTime": 38,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s35",
    "hospitalId": "h3",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 570,
    "estimatedWaitTime": 46,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s36",
    "hospitalId": "h3",
    "name": "Thyroid Profile",
    "category": "Pathology",
    "price": 940,
    "estimatedWaitTime": 110,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s37",
    "hospitalId": "h3",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 16990,
    "estimatedWaitTime": 54,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s38",
    "hospitalId": "h3",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1400,
    "estimatedWaitTime": 42,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s39",
    "hospitalId": "h3",
    "name": "ECG",
    "category": "Cardiology",
    "price": 340,
    "estimatedWaitTime": 50,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s40",
    "hospitalId": "h3",
    "name": "Liver Function Test (LFT)",
    "category": "Pathology",
    "price": 870,
    "estimatedWaitTime": 17,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s41",
    "hospitalId": "h3",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1290,
    "estimatedWaitTime": 92,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s42",
    "hospitalId": "h3",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 800,
    "estimatedWaitTime": 8,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s43",
    "hospitalId": "h3",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 4230,
    "estimatedWaitTime": 86,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s44",
    "hospitalId": "h3",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 1110,
    "estimatedWaitTime": 31,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s45",
    "hospitalId": "h4",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 2180,
    "estimatedWaitTime": 6,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s46",
    "hospitalId": "h4",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 19970,
    "estimatedWaitTime": 89,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s47",
    "hospitalId": "h4",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 8090,
    "estimatedWaitTime": 83,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s48",
    "hospitalId": "h4",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 440,
    "estimatedWaitTime": 19,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s49",
    "hospitalId": "h4",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1480,
    "estimatedWaitTime": 67,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s50",
    "hospitalId": "h4",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 4560,
    "estimatedWaitTime": 22,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s51",
    "hospitalId": "h4",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 660,
    "estimatedWaitTime": 77,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s52",
    "hospitalId": "h4",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 780,
    "estimatedWaitTime": 88,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s53",
    "hospitalId": "h4",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 500,
    "estimatedWaitTime": 112,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s54",
    "hospitalId": "h4",
    "name": "Liver Function Test (LFT)",
    "category": "Pathology",
    "price": 660,
    "estimatedWaitTime": 15,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s55",
    "hospitalId": "h4",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1170,
    "estimatedWaitTime": 69,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s56",
    "hospitalId": "h4",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 630,
    "estimatedWaitTime": 100,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s57",
    "hospitalId": "h4",
    "name": "Kidney Function Test (KFT)",
    "category": "Pathology",
    "price": 920,
    "estimatedWaitTime": 109,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s58",
    "hospitalId": "h4",
    "name": "Comprehensive Health Checkup",
    "category": "Packages",
    "price": 4150,
    "estimatedWaitTime": 100,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s59",
    "hospitalId": "h4",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 940,
    "estimatedWaitTime": 70,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s60",
    "hospitalId": "h4",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 790,
    "estimatedWaitTime": 20,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s61",
    "hospitalId": "h4",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 960,
    "estimatedWaitTime": 115,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s62",
    "hospitalId": "h4",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 7410,
    "estimatedWaitTime": 84,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s63",
    "hospitalId": "h4",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 920,
    "estimatedWaitTime": 69,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s64",
    "hospitalId": "h4",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 520,
    "estimatedWaitTime": 32,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s65",
    "hospitalId": "h5",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1690,
    "estimatedWaitTime": 89,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s66",
    "hospitalId": "h5",
    "name": "Vitamin D Test",
    "category": "Pathology",
    "price": 1290,
    "estimatedWaitTime": 11,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s67",
    "hospitalId": "h5",
    "name": "Routine Urine Test",
    "category": "Pathology",
    "price": 200,
    "estimatedWaitTime": 34,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s68",
    "hospitalId": "h5",
    "name": "Liver Function Test (LFT)",
    "category": "Pathology",
    "price": 870,
    "estimatedWaitTime": 9,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s69",
    "hospitalId": "h5",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 430,
    "estimatedWaitTime": 74,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s70",
    "hospitalId": "h5",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 670,
    "estimatedWaitTime": 29,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s71",
    "hospitalId": "h5",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1790,
    "estimatedWaitTime": 81,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s72",
    "hospitalId": "h5",
    "name": "Kidney Function Test (KFT)",
    "category": "Pathology",
    "price": 710,
    "estimatedWaitTime": 110,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s73",
    "hospitalId": "h5",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 810,
    "estimatedWaitTime": 107,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s74",
    "hospitalId": "h5",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 7730,
    "estimatedWaitTime": 78,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s75",
    "hospitalId": "h5",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 1850,
    "estimatedWaitTime": 31,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s76",
    "hospitalId": "h5",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1020,
    "estimatedWaitTime": 104,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s77",
    "hospitalId": "h5",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 430,
    "estimatedWaitTime": 12,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s78",
    "hospitalId": "h6",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 760,
    "estimatedWaitTime": 71,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s79",
    "hospitalId": "h6",
    "name": "Vitamin D Test",
    "category": "Pathology",
    "price": 1220,
    "estimatedWaitTime": 119,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s80",
    "hospitalId": "h6",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 6780,
    "estimatedWaitTime": 22,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s81",
    "hospitalId": "h6",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1120,
    "estimatedWaitTime": 18,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s82",
    "hospitalId": "h6",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 660,
    "estimatedWaitTime": 21,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s83",
    "hospitalId": "h6",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1390,
    "estimatedWaitTime": 80,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s84",
    "hospitalId": "h6",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 19040,
    "estimatedWaitTime": 112,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s85",
    "hospitalId": "h6",
    "name": "CT Scan Head",
    "category": "Imaging",
    "price": 4650,
    "estimatedWaitTime": 76,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s86",
    "hospitalId": "h6",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 2220,
    "estimatedWaitTime": 20,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s87",
    "hospitalId": "h6",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 650,
    "estimatedWaitTime": 119,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s88",
    "hospitalId": "h7",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 780,
    "estimatedWaitTime": 105,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s89",
    "hospitalId": "h7",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 430,
    "estimatedWaitTime": 61,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s90",
    "hospitalId": "h7",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 6610,
    "estimatedWaitTime": 60,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s91",
    "hospitalId": "h7",
    "name": "Vitamin D Test",
    "category": "Pathology",
    "price": 1280,
    "estimatedWaitTime": 71,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s92",
    "hospitalId": "h7",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 1020,
    "estimatedWaitTime": 78,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s93",
    "hospitalId": "h7",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 690,
    "estimatedWaitTime": 112,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s94",
    "hospitalId": "h7",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 420,
    "estimatedWaitTime": 91,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s95",
    "hospitalId": "h7",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 710,
    "estimatedWaitTime": 115,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s96",
    "hospitalId": "h7",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2480,
    "estimatedWaitTime": 104,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s97",
    "hospitalId": "h7",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 6780,
    "estimatedWaitTime": 76,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s98",
    "hospitalId": "h7",
    "name": "Kidney Function Test (KFT)",
    "category": "Pathology",
    "price": 890,
    "estimatedWaitTime": 43,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s99",
    "hospitalId": "h7",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 510,
    "estimatedWaitTime": 79,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s100",
    "hospitalId": "h7",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1280,
    "estimatedWaitTime": 113,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s101",
    "hospitalId": "h7",
    "name": "Pediatric Consultation",
    "category": "Consultation",
    "price": 560,
    "estimatedWaitTime": 86,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s102",
    "hospitalId": "h7",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 620,
    "estimatedWaitTime": 41,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s103",
    "hospitalId": "h7",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 980,
    "estimatedWaitTime": 101,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s104",
    "hospitalId": "h7",
    "name": "CT Scan Head",
    "category": "Imaging",
    "price": 4200,
    "estimatedWaitTime": 9,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s105",
    "hospitalId": "h7",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1160,
    "estimatedWaitTime": 16,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s106",
    "hospitalId": "h7",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 5750,
    "estimatedWaitTime": 119,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s107",
    "hospitalId": "h8",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2260,
    "estimatedWaitTime": 28,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s108",
    "hospitalId": "h8",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1260,
    "estimatedWaitTime": 117,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s109",
    "hospitalId": "h8",
    "name": "CT Scan Head",
    "category": "Imaging",
    "price": 3930,
    "estimatedWaitTime": 117,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s110",
    "hospitalId": "h8",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 700,
    "estimatedWaitTime": 25,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s111",
    "hospitalId": "h8",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 8270,
    "estimatedWaitTime": 83,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s112",
    "hospitalId": "h8",
    "name": "Thyroid Profile",
    "category": "Pathology",
    "price": 910,
    "estimatedWaitTime": 115,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s113",
    "hospitalId": "h8",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 570,
    "estimatedWaitTime": 62,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s114",
    "hospitalId": "h8",
    "name": "Kidney Function Test (KFT)",
    "category": "Pathology",
    "price": 940,
    "estimatedWaitTime": 108,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s115",
    "hospitalId": "h8",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 20730,
    "estimatedWaitTime": 110,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s116",
    "hospitalId": "h8",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 390,
    "estimatedWaitTime": 27,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s117",
    "hospitalId": "h8",
    "name": "Comprehensive Health Checkup",
    "category": "Packages",
    "price": 5340,
    "estimatedWaitTime": 63,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s118",
    "hospitalId": "h8",
    "name": "ECG",
    "category": "Cardiology",
    "price": 350,
    "estimatedWaitTime": 83,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s119",
    "hospitalId": "h8",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1400,
    "estimatedWaitTime": 78,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s120",
    "hospitalId": "h8",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 620,
    "estimatedWaitTime": 87,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s121",
    "hospitalId": "h8",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 500,
    "estimatedWaitTime": 92,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s122",
    "hospitalId": "h8",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 5340,
    "estimatedWaitTime": 48,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s123",
    "hospitalId": "h8",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1300,
    "estimatedWaitTime": 43,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s124",
    "hospitalId": "h8",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 650,
    "estimatedWaitTime": 80,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s125",
    "hospitalId": "h8",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1090,
    "estimatedWaitTime": 42,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s126",
    "hospitalId": "h9",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 470,
    "estimatedWaitTime": 93,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s127",
    "hospitalId": "h9",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 7800,
    "estimatedWaitTime": 85,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s128",
    "hospitalId": "h9",
    "name": "Kidney Function Test (KFT)",
    "category": "Pathology",
    "price": 750,
    "estimatedWaitTime": 30,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s129",
    "hospitalId": "h9",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2980,
    "estimatedWaitTime": 55,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s130",
    "hospitalId": "h9",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 430,
    "estimatedWaitTime": 45,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s131",
    "hospitalId": "h9",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 5030,
    "estimatedWaitTime": 59,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s132",
    "hospitalId": "h9",
    "name": "Neurology Consultation",
    "category": "Consultation",
    "price": 1350,
    "estimatedWaitTime": 93,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s133",
    "hospitalId": "h9",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1750,
    "estimatedWaitTime": 51,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s134",
    "hospitalId": "h9",
    "name": "Comprehensive Health Checkup",
    "category": "Packages",
    "price": 4020,
    "estimatedWaitTime": 103,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s135",
    "hospitalId": "h9",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 710,
    "estimatedWaitTime": 61,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s136",
    "hospitalId": "h9",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 6530,
    "estimatedWaitTime": 119,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s137",
    "hospitalId": "h9",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 15390,
    "estimatedWaitTime": 62,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s138",
    "hospitalId": "h9",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 940,
    "estimatedWaitTime": 10,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s139",
    "hospitalId": "h9",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 710,
    "estimatedWaitTime": 67,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s140",
    "hospitalId": "h9",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 870,
    "estimatedWaitTime": 81,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s141",
    "hospitalId": "h9",
    "name": "Pediatric Consultation",
    "category": "Consultation",
    "price": 480,
    "estimatedWaitTime": 49,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s142",
    "hospitalId": "h9",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 2200,
    "estimatedWaitTime": 103,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s143",
    "hospitalId": "h9",
    "name": "Liver Function Test (LFT)",
    "category": "Pathology",
    "price": 640,
    "estimatedWaitTime": 70,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s144",
    "hospitalId": "h9",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1220,
    "estimatedWaitTime": 19,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s145",
    "hospitalId": "h10",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 940,
    "estimatedWaitTime": 36,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s146",
    "hospitalId": "h10",
    "name": "Comprehensive Health Checkup",
    "category": "Packages",
    "price": 4550,
    "estimatedWaitTime": 79,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s147",
    "hospitalId": "h10",
    "name": "Vitamin D Test",
    "category": "Pathology",
    "price": 1090,
    "estimatedWaitTime": 30,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s148",
    "hospitalId": "h10",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 900,
    "estimatedWaitTime": 16,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s149",
    "hospitalId": "h10",
    "name": "Routine Urine Test",
    "category": "Pathology",
    "price": 200,
    "estimatedWaitTime": 88,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s150",
    "hospitalId": "h10",
    "name": "Kidney Function Test (KFT)",
    "category": "Pathology",
    "price": 900,
    "estimatedWaitTime": 17,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s151",
    "hospitalId": "h10",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1500,
    "estimatedWaitTime": 60,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s152",
    "hospitalId": "h10",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 700,
    "estimatedWaitTime": 86,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s153",
    "hospitalId": "h10",
    "name": "Thyroid Profile",
    "category": "Pathology",
    "price": 720,
    "estimatedWaitTime": 111,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s154",
    "hospitalId": "h10",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 7680,
    "estimatedWaitTime": 87,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s155",
    "hospitalId": "h10",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 8770,
    "estimatedWaitTime": 38,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s156",
    "hospitalId": "h10",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1620,
    "estimatedWaitTime": 66,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s157",
    "hospitalId": "h10",
    "name": "Pediatric Consultation",
    "category": "Consultation",
    "price": 530,
    "estimatedWaitTime": 26,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s158",
    "hospitalId": "h10",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1100,
    "estimatedWaitTime": 114,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s159",
    "hospitalId": "h10",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1280,
    "estimatedWaitTime": 42,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s160",
    "hospitalId": "h10",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 860,
    "estimatedWaitTime": 76,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s161",
    "hospitalId": "h11",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2320,
    "estimatedWaitTime": 104,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s162",
    "hospitalId": "h11",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 6800,
    "estimatedWaitTime": 38,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s163",
    "hospitalId": "h11",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 770,
    "estimatedWaitTime": 89,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s164",
    "hospitalId": "h11",
    "name": "Liver Function Test (LFT)",
    "category": "Pathology",
    "price": 830,
    "estimatedWaitTime": 14,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s165",
    "hospitalId": "h11",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 18550,
    "estimatedWaitTime": 78,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s166",
    "hospitalId": "h11",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 5280,
    "estimatedWaitTime": 110,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s167",
    "hospitalId": "h11",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 920,
    "estimatedWaitTime": 23,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s168",
    "hospitalId": "h11",
    "name": "Comprehensive Health Checkup",
    "category": "Packages",
    "price": 3860,
    "estimatedWaitTime": 63,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s169",
    "hospitalId": "h11",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 650,
    "estimatedWaitTime": 94,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s170",
    "hospitalId": "h11",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1350,
    "estimatedWaitTime": 106,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s171",
    "hospitalId": "h11",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 850,
    "estimatedWaitTime": 62,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s172",
    "hospitalId": "h11",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1310,
    "estimatedWaitTime": 99,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s173",
    "hospitalId": "h11",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 450,
    "estimatedWaitTime": 55,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s174",
    "hospitalId": "h11",
    "name": "Vitamin D Test",
    "category": "Pathology",
    "price": 1420,
    "estimatedWaitTime": 97,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s175",
    "hospitalId": "h11",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1370,
    "estimatedWaitTime": 64,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s176",
    "hospitalId": "h11",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 950,
    "estimatedWaitTime": 96,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s177",
    "hospitalId": "h11",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 960,
    "estimatedWaitTime": 110,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s178",
    "hospitalId": "h11",
    "name": "Kidney Function Test (KFT)",
    "category": "Pathology",
    "price": 800,
    "estimatedWaitTime": 42,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s179",
    "hospitalId": "h11",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 790,
    "estimatedWaitTime": 37,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s180",
    "hospitalId": "h12",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2740,
    "estimatedWaitTime": 33,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s181",
    "hospitalId": "h12",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 1000,
    "estimatedWaitTime": 80,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s182",
    "hospitalId": "h12",
    "name": "Thyroid Profile",
    "category": "Pathology",
    "price": 970,
    "estimatedWaitTime": 31,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s183",
    "hospitalId": "h12",
    "name": "Routine Urine Test",
    "category": "Pathology",
    "price": 170,
    "estimatedWaitTime": 53,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s184",
    "hospitalId": "h12",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 790,
    "estimatedWaitTime": 91,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s185",
    "hospitalId": "h12",
    "name": "Neurology Consultation",
    "category": "Consultation",
    "price": 1090,
    "estimatedWaitTime": 10,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s186",
    "hospitalId": "h12",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 660,
    "estimatedWaitTime": 104,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s187",
    "hospitalId": "h12",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1800,
    "estimatedWaitTime": 96,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s188",
    "hospitalId": "h12",
    "name": "CT Scan Head",
    "category": "Imaging",
    "price": 3350,
    "estimatedWaitTime": 15,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s189",
    "hospitalId": "h12",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 810,
    "estimatedWaitTime": 15,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s190",
    "hospitalId": "h12",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 4940,
    "estimatedWaitTime": 58,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s191",
    "hospitalId": "h12",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 800,
    "estimatedWaitTime": 80,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s192",
    "hospitalId": "h12",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1100,
    "estimatedWaitTime": 75,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s193",
    "hospitalId": "h13",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1340,
    "estimatedWaitTime": 68,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s194",
    "hospitalId": "h13",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 7040,
    "estimatedWaitTime": 33,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s195",
    "hospitalId": "h13",
    "name": "Kidney Function Test (KFT)",
    "category": "Pathology",
    "price": 810,
    "estimatedWaitTime": 67,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s196",
    "hospitalId": "h13",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 350,
    "estimatedWaitTime": 67,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s197",
    "hospitalId": "h13",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 740,
    "estimatedWaitTime": 52,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s198",
    "hospitalId": "h13",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 960,
    "estimatedWaitTime": 103,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s199",
    "hospitalId": "h13",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 410,
    "estimatedWaitTime": 30,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s200",
    "hospitalId": "h13",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 2110,
    "estimatedWaitTime": 104,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s201",
    "hospitalId": "h13",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 8690,
    "estimatedWaitTime": 14,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s202",
    "hospitalId": "h13",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 830,
    "estimatedWaitTime": 46,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s203",
    "hospitalId": "h13",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 610,
    "estimatedWaitTime": 25,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s204",
    "hospitalId": "h13",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 810,
    "estimatedWaitTime": 66,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s205",
    "hospitalId": "h13",
    "name": "ECG",
    "category": "Cardiology",
    "price": 280,
    "estimatedWaitTime": 60,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s206",
    "hospitalId": "h13",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1710,
    "estimatedWaitTime": 28,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s207",
    "hospitalId": "h13",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 710,
    "estimatedWaitTime": 51,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s208",
    "hospitalId": "h13",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 960,
    "estimatedWaitTime": 111,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s209",
    "hospitalId": "h13",
    "name": "Liver Function Test (LFT)",
    "category": "Pathology",
    "price": 700,
    "estimatedWaitTime": 26,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s210",
    "hospitalId": "h13",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 16560,
    "estimatedWaitTime": 110,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s211",
    "hospitalId": "h14",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 440,
    "estimatedWaitTime": 81,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s212",
    "hospitalId": "h14",
    "name": "Pediatric Consultation",
    "category": "Consultation",
    "price": 530,
    "estimatedWaitTime": 50,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s213",
    "hospitalId": "h14",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 8270,
    "estimatedWaitTime": 65,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s214",
    "hospitalId": "h14",
    "name": "Liver Function Test (LFT)",
    "category": "Pathology",
    "price": 670,
    "estimatedWaitTime": 91,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s215",
    "hospitalId": "h14",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 1120,
    "estimatedWaitTime": 58,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s216",
    "hospitalId": "h14",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 760,
    "estimatedWaitTime": 54,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s217",
    "hospitalId": "h14",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1090,
    "estimatedWaitTime": 85,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s218",
    "hospitalId": "h14",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 800,
    "estimatedWaitTime": 33,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s219",
    "hospitalId": "h14",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 560,
    "estimatedWaitTime": 58,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s220",
    "hospitalId": "h14",
    "name": "Thyroid Profile",
    "category": "Pathology",
    "price": 830,
    "estimatedWaitTime": 117,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s221",
    "hospitalId": "h14",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1540,
    "estimatedWaitTime": 9,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s222",
    "hospitalId": "h14",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 650,
    "estimatedWaitTime": 57,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s223",
    "hospitalId": "h14",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 5540,
    "estimatedWaitTime": 33,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s224",
    "hospitalId": "h14",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1230,
    "estimatedWaitTime": 13,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s225",
    "hospitalId": "h14",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 17480,
    "estimatedWaitTime": 26,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s226",
    "hospitalId": "h14",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 8670,
    "estimatedWaitTime": 77,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s227",
    "hospitalId": "h14",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 2280,
    "estimatedWaitTime": 43,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s228",
    "hospitalId": "h14",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1650,
    "estimatedWaitTime": 37,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s229",
    "hospitalId": "h14",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 460,
    "estimatedWaitTime": 12,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s230",
    "hospitalId": "h15",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 9240,
    "estimatedWaitTime": 44,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s231",
    "hospitalId": "h15",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 910,
    "estimatedWaitTime": 83,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s232",
    "hospitalId": "h15",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 480,
    "estimatedWaitTime": 7,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s233",
    "hospitalId": "h15",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 8590,
    "estimatedWaitTime": 118,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s234",
    "hospitalId": "h15",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 600,
    "estimatedWaitTime": 108,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s235",
    "hospitalId": "h15",
    "name": "Vitamin D Test",
    "category": "Pathology",
    "price": 1220,
    "estimatedWaitTime": 98,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s236",
    "hospitalId": "h15",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 820,
    "estimatedWaitTime": 112,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s237",
    "hospitalId": "h15",
    "name": "CT Scan Head",
    "category": "Imaging",
    "price": 4330,
    "estimatedWaitTime": 59,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s238",
    "hospitalId": "h15",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 470,
    "estimatedWaitTime": 46,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s239",
    "hospitalId": "h15",
    "name": "Comprehensive Health Checkup",
    "category": "Packages",
    "price": 4300,
    "estimatedWaitTime": 75,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s240",
    "hospitalId": "h15",
    "name": "Neurology Consultation",
    "category": "Consultation",
    "price": 1020,
    "estimatedWaitTime": 16,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s241",
    "hospitalId": "h15",
    "name": "ECG",
    "category": "Cardiology",
    "price": 280,
    "estimatedWaitTime": 102,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s242",
    "hospitalId": "h15",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 490,
    "estimatedWaitTime": 38,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s243",
    "hospitalId": "h15",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 970,
    "estimatedWaitTime": 21,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s244",
    "hospitalId": "h16",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2360,
    "estimatedWaitTime": 56,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s245",
    "hospitalId": "h16",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 590,
    "estimatedWaitTime": 62,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s246",
    "hospitalId": "h16",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 6670,
    "estimatedWaitTime": 90,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s247",
    "hospitalId": "h16",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 5580,
    "estimatedWaitTime": 40,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s248",
    "hospitalId": "h16",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1720,
    "estimatedWaitTime": 98,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s249",
    "hospitalId": "h16",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1280,
    "estimatedWaitTime": 86,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s250",
    "hospitalId": "h16",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 16460,
    "estimatedWaitTime": 114,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s251",
    "hospitalId": "h16",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 830,
    "estimatedWaitTime": 53,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s252",
    "hospitalId": "h16",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 700,
    "estimatedWaitTime": 60,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s253",
    "hospitalId": "h16",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 410,
    "estimatedWaitTime": 60,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s254",
    "hospitalId": "h16",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 590,
    "estimatedWaitTime": 81,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s255",
    "hospitalId": "h17",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 730,
    "estimatedWaitTime": 5,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s256",
    "hospitalId": "h17",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 770,
    "estimatedWaitTime": 104,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s257",
    "hospitalId": "h17",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 19390,
    "estimatedWaitTime": 97,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s258",
    "hospitalId": "h17",
    "name": "Vitamin D Test",
    "category": "Pathology",
    "price": 1130,
    "estimatedWaitTime": 85,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s259",
    "hospitalId": "h17",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 750,
    "estimatedWaitTime": 9,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s260",
    "hospitalId": "h17",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 710,
    "estimatedWaitTime": 31,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s261",
    "hospitalId": "h17",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1360,
    "estimatedWaitTime": 39,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s262",
    "hospitalId": "h17",
    "name": "Pediatric Consultation",
    "category": "Consultation",
    "price": 650,
    "estimatedWaitTime": 46,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s263",
    "hospitalId": "h17",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 770,
    "estimatedWaitTime": 13,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s264",
    "hospitalId": "h17",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1180,
    "estimatedWaitTime": 35,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s265",
    "hospitalId": "h17",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 430,
    "estimatedWaitTime": 55,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s266",
    "hospitalId": "h17",
    "name": "Comprehensive Health Checkup",
    "category": "Packages",
    "price": 4100,
    "estimatedWaitTime": 15,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s267",
    "hospitalId": "h17",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 440,
    "estimatedWaitTime": 43,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s268",
    "hospitalId": "h17",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1330,
    "estimatedWaitTime": 19,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s269",
    "hospitalId": "h17",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2780,
    "estimatedWaitTime": 46,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s270",
    "hospitalId": "h17",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 860,
    "estimatedWaitTime": 86,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s271",
    "hospitalId": "h17",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 5180,
    "estimatedWaitTime": 116,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s272",
    "hospitalId": "h17",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 1990,
    "estimatedWaitTime": 93,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s273",
    "hospitalId": "h17",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 530,
    "estimatedWaitTime": 82,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s274",
    "hospitalId": "h17",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1640,
    "estimatedWaitTime": 76,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s275",
    "hospitalId": "h18",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 470,
    "estimatedWaitTime": 32,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s276",
    "hospitalId": "h18",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 850,
    "estimatedWaitTime": 69,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s277",
    "hospitalId": "h18",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 540,
    "estimatedWaitTime": 34,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s278",
    "hospitalId": "h18",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 2150,
    "estimatedWaitTime": 93,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s279",
    "hospitalId": "h18",
    "name": "CT Scan Head",
    "category": "Imaging",
    "price": 4170,
    "estimatedWaitTime": 17,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s280",
    "hospitalId": "h18",
    "name": "Pediatric Consultation",
    "category": "Consultation",
    "price": 590,
    "estimatedWaitTime": 26,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s281",
    "hospitalId": "h18",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1400,
    "estimatedWaitTime": 116,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s282",
    "hospitalId": "h18",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 740,
    "estimatedWaitTime": 70,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s283",
    "hospitalId": "h18",
    "name": "Neurology Consultation",
    "category": "Consultation",
    "price": 1010,
    "estimatedWaitTime": 7,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s284",
    "hospitalId": "h18",
    "name": "Vitamin D Test",
    "category": "Pathology",
    "price": 1280,
    "estimatedWaitTime": 87,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s285",
    "hospitalId": "h19",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 890,
    "estimatedWaitTime": 90,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s286",
    "hospitalId": "h19",
    "name": "Thyroid Profile",
    "category": "Pathology",
    "price": 840,
    "estimatedWaitTime": 55,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s287",
    "hospitalId": "h19",
    "name": "ECG",
    "category": "Cardiology",
    "price": 270,
    "estimatedWaitTime": 112,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s288",
    "hospitalId": "h19",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1020,
    "estimatedWaitTime": 10,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s289",
    "hospitalId": "h19",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2510,
    "estimatedWaitTime": 54,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s290",
    "hospitalId": "h19",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 810,
    "estimatedWaitTime": 119,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s291",
    "hospitalId": "h19",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1340,
    "estimatedWaitTime": 50,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s292",
    "hospitalId": "h19",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 870,
    "estimatedWaitTime": 110,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s293",
    "hospitalId": "h19",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 2240,
    "estimatedWaitTime": 118,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s294",
    "hospitalId": "h19",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 580,
    "estimatedWaitTime": 61,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s295",
    "hospitalId": "h19",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 620,
    "estimatedWaitTime": 88,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s296",
    "hospitalId": "h19",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 16250,
    "estimatedWaitTime": 119,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s297",
    "hospitalId": "h20",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1000,
    "estimatedWaitTime": 57,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s298",
    "hospitalId": "h20",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1730,
    "estimatedWaitTime": 7,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s299",
    "hospitalId": "h20",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 590,
    "estimatedWaitTime": 48,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s300",
    "hospitalId": "h20",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 6720,
    "estimatedWaitTime": 45,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s301",
    "hospitalId": "h20",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 950,
    "estimatedWaitTime": 58,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s302",
    "hospitalId": "h20",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 14480,
    "estimatedWaitTime": 77,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s303",
    "hospitalId": "h20",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 570,
    "estimatedWaitTime": 118,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s304",
    "hospitalId": "h20",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 810,
    "estimatedWaitTime": 115,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s305",
    "hospitalId": "h20",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 670,
    "estimatedWaitTime": 110,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s306",
    "hospitalId": "h20",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1300,
    "estimatedWaitTime": 112,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s307",
    "hospitalId": "h20",
    "name": "Thyroid Profile",
    "category": "Pathology",
    "price": 870,
    "estimatedWaitTime": 50,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s308",
    "hospitalId": "h20",
    "name": "Liver Function Test (LFT)",
    "category": "Pathology",
    "price": 720,
    "estimatedWaitTime": 48,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s309",
    "hospitalId": "h20",
    "name": "Neurology Consultation",
    "category": "Consultation",
    "price": 960,
    "estimatedWaitTime": 31,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s310",
    "hospitalId": "h20",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 760,
    "estimatedWaitTime": 36,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s311",
    "hospitalId": "h20",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 820,
    "estimatedWaitTime": 34,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s312",
    "hospitalId": "h20",
    "name": "Pediatric Consultation",
    "category": "Consultation",
    "price": 690,
    "estimatedWaitTime": 115,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s313",
    "hospitalId": "h20",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 750,
    "estimatedWaitTime": 18,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s314",
    "hospitalId": "h20",
    "name": "ECG",
    "category": "Cardiology",
    "price": 270,
    "estimatedWaitTime": 44,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s315",
    "hospitalId": "h20",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 470,
    "estimatedWaitTime": 50,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s316",
    "hospitalId": "h20",
    "name": "Comprehensive Health Checkup",
    "category": "Packages",
    "price": 4370,
    "estimatedWaitTime": 39,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s317",
    "hospitalId": "h21",
    "name": "ENT Consultation",
    "category": "Consultation",
    "price": 700,
    "estimatedWaitTime": 27,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s318",
    "hospitalId": "h21",
    "name": "CT Scan Head",
    "category": "Imaging",
    "price": 3730,
    "estimatedWaitTime": 45,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s319",
    "hospitalId": "h21",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 500,
    "estimatedWaitTime": 21,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s320",
    "hospitalId": "h21",
    "name": "Diabetes Screening",
    "category": "Pathology",
    "price": 590,
    "estimatedWaitTime": 68,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s321",
    "hospitalId": "h21",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1290,
    "estimatedWaitTime": 66,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s322",
    "hospitalId": "h21",
    "name": "Pediatric Consultation",
    "category": "Consultation",
    "price": 510,
    "estimatedWaitTime": 65,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s323",
    "hospitalId": "h21",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1220,
    "estimatedWaitTime": 55,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s324",
    "hospitalId": "h21",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 720,
    "estimatedWaitTime": 10,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s325",
    "hospitalId": "h21",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 810,
    "estimatedWaitTime": 30,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s326",
    "hospitalId": "h21",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1430,
    "estimatedWaitTime": 37,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s327",
    "hospitalId": "h21",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 21290,
    "estimatedWaitTime": 110,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s328",
    "hospitalId": "h21",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 580,
    "estimatedWaitTime": 11,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s329",
    "hospitalId": "h21",
    "name": "ECG",
    "category": "Cardiology",
    "price": 310,
    "estimatedWaitTime": 92,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s330",
    "hospitalId": "h21",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2240,
    "estimatedWaitTime": 39,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s331",
    "hospitalId": "h22",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 990,
    "estimatedWaitTime": 60,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s332",
    "hospitalId": "h22",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 470,
    "estimatedWaitTime": 42,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s333",
    "hospitalId": "h22",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 670,
    "estimatedWaitTime": 106,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s334",
    "hospitalId": "h22",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 450,
    "estimatedWaitTime": 10,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s335",
    "hospitalId": "h22",
    "name": "Oncology Consultation",
    "category": "Consultation",
    "price": 1690,
    "estimatedWaitTime": 82,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s336",
    "hospitalId": "h22",
    "name": "Neurology Consultation",
    "category": "Consultation",
    "price": 1080,
    "estimatedWaitTime": 95,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s337",
    "hospitalId": "h22",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 2270,
    "estimatedWaitTime": 8,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s338",
    "hospitalId": "h22",
    "name": "Thyroid Profile",
    "category": "Pathology",
    "price": 1060,
    "estimatedWaitTime": 86,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s339",
    "hospitalId": "h22",
    "name": "Routine Urine Test",
    "category": "Pathology",
    "price": 230,
    "estimatedWaitTime": 116,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s340",
    "hospitalId": "h22",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 4170,
    "estimatedWaitTime": 49,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s341",
    "hospitalId": "h23",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 2300,
    "estimatedWaitTime": 23,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s342",
    "hospitalId": "h23",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 6000,
    "estimatedWaitTime": 57,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s343",
    "hospitalId": "h23",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 770,
    "estimatedWaitTime": 68,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s344",
    "hospitalId": "h23",
    "name": "General Physician Consultation",
    "category": "Consultation",
    "price": 650,
    "estimatedWaitTime": 114,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s345",
    "hospitalId": "h23",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2340,
    "estimatedWaitTime": 22,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s346",
    "hospitalId": "h23",
    "name": "Neurology Consultation",
    "category": "Consultation",
    "price": 1270,
    "estimatedWaitTime": 97,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s347",
    "hospitalId": "h23",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1340,
    "estimatedWaitTime": 18,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s348",
    "hospitalId": "h23",
    "name": "Gynecology Consultation",
    "category": "Consultation",
    "price": 730,
    "estimatedWaitTime": 80,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s349",
    "hospitalId": "h23",
    "name": "ECG",
    "category": "Cardiology",
    "price": 270,
    "estimatedWaitTime": 76,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s350",
    "hospitalId": "h23",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 4070,
    "estimatedWaitTime": 30,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s351",
    "hospitalId": "h23",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1000,
    "estimatedWaitTime": 119,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s352",
    "hospitalId": "h23",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1300,
    "estimatedWaitTime": 115,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s353",
    "hospitalId": "h24",
    "name": "Chest X-Ray",
    "category": "Imaging",
    "price": 540,
    "estimatedWaitTime": 87,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s354",
    "hospitalId": "h24",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 440,
    "estimatedWaitTime": 51,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s355",
    "hospitalId": "h24",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 400,
    "estimatedWaitTime": 28,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s356",
    "hospitalId": "h24",
    "name": "Mammography",
    "category": "Imaging",
    "price": 2910,
    "estimatedWaitTime": 37,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s357",
    "hospitalId": "h24",
    "name": "Routine Urine Test",
    "category": "Pathology",
    "price": 190,
    "estimatedWaitTime": 66,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s358",
    "hospitalId": "h24",
    "name": "Basic Health Checkup",
    "category": "Packages",
    "price": 1380,
    "estimatedWaitTime": 109,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s359",
    "hospitalId": "h24",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 8280,
    "estimatedWaitTime": 69,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s360",
    "hospitalId": "h24",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 4150,
    "estimatedWaitTime": 38,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s361",
    "hospitalId": "h24",
    "name": "Liver Function Test (LFT)",
    "category": "Pathology",
    "price": 640,
    "estimatedWaitTime": 102,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s362",
    "hospitalId": "h24",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 680,
    "estimatedWaitTime": 38,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s363",
    "hospitalId": "h24",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 9470,
    "estimatedWaitTime": 42,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s364",
    "hospitalId": "h24",
    "name": "Vitamin D Test",
    "category": "Pathology",
    "price": 980,
    "estimatedWaitTime": 110,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s365",
    "hospitalId": "h24",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 810,
    "estimatedWaitTime": 35,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s366",
    "hospitalId": "h25",
    "name": "Dental Consultation",
    "category": "Consultation",
    "price": 460,
    "estimatedWaitTime": 25,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s367",
    "hospitalId": "h25",
    "name": "Complete Blood Count (CBC)",
    "category": "Pathology",
    "price": 410,
    "estimatedWaitTime": 100,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s368",
    "hospitalId": "h25",
    "name": "MRI Spine",
    "category": "Imaging",
    "price": 8490,
    "estimatedWaitTime": 107,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s369",
    "hospitalId": "h25",
    "name": "PET Scan Whole Body",
    "category": "Imaging",
    "price": 18200,
    "estimatedWaitTime": 40,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s370",
    "hospitalId": "h25",
    "name": "Thyroid Profile",
    "category": "Pathology",
    "price": 980,
    "estimatedWaitTime": 81,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s371",
    "hospitalId": "h25",
    "name": "Vitamin B12 Test",
    "category": "Pathology",
    "price": 810,
    "estimatedWaitTime": 66,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s372",
    "hospitalId": "h25",
    "name": "Neurology Consultation",
    "category": "Consultation",
    "price": 1150,
    "estimatedWaitTime": 77,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s373",
    "hospitalId": "h25",
    "name": "Lipid Profile",
    "category": "Pathology",
    "price": 750,
    "estimatedWaitTime": 35,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s374",
    "hospitalId": "h25",
    "name": "ECG",
    "category": "Cardiology",
    "price": 270,
    "estimatedWaitTime": 81,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s375",
    "hospitalId": "h25",
    "name": "CT Scan Abdomen",
    "category": "Imaging",
    "price": 5260,
    "estimatedWaitTime": 35,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s376",
    "hospitalId": "h25",
    "name": "CT Scan Head",
    "category": "Imaging",
    "price": 4780,
    "estimatedWaitTime": 52,
    "availableSlots": [
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s377",
    "hospitalId": "h25",
    "name": "Ultrasound Pelvis",
    "category": "Imaging",
    "price": 1310,
    "estimatedWaitTime": 73,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s378",
    "hospitalId": "h25",
    "name": "MRI Brain",
    "category": "Imaging",
    "price": 9150,
    "estimatedWaitTime": 72,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s379",
    "hospitalId": "h25",
    "name": "Ultrasound Whole Abdomen",
    "category": "Imaging",
    "price": 1350,
    "estimatedWaitTime": 75,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s380",
    "hospitalId": "h25",
    "name": "Orthopedic Consultation",
    "category": "Consultation",
    "price": 800,
    "estimatedWaitTime": 64,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s381",
    "hospitalId": "h25",
    "name": "Cardiology Consultation",
    "category": "Consultation",
    "price": 1180,
    "estimatedWaitTime": 10,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s382",
    "hospitalId": "h25",
    "name": "Dermatology Consultation",
    "category": "Consultation",
    "price": 870,
    "estimatedWaitTime": 43,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s383",
    "hospitalId": "h25",
    "name": "Joint X-Ray",
    "category": "Imaging",
    "price": 670,
    "estimatedWaitTime": 87,
    "availableSlots": [
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s384",
    "hospitalId": "h25",
    "name": "Comprehensive Health Checkup",
    "category": "Packages",
    "price": 4880,
    "estimatedWaitTime": 58,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  },
  {
    "id": "s385",
    "hospitalId": "h25",
    "name": "2D Echo",
    "category": "Cardiology",
    "price": 1780,
    "estimatedWaitTime": 106,
    "availableSlots": [
      "2026-08-25T04:30:00.000Z",
      "2026-08-25T09:00:00.000Z",
      "2026-08-26T03:30:00.000Z"
    ]
  }
];
