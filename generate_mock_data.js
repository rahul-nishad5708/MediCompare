const fs = require('fs');
const path = require('path');

const NUM_HOSPITALS = 25;

const hospitalNames = [
  "Apollo City Center", "Lifeline Diagnostics", "Metro General Hospital",
  "Sunrise Health Clinic", "CareWell Multi-Specialty", "Fortis Health Network",
  "Max Super Specialty", "CityCare Medical Center", "Global Hospitals",
  "Pioneer Diagnostics", "Star Health Institute", "Unity Hospital",
  "Narayana Health", "Manipal Hospital", "Medanta The Medicity",
  "Kokilaben Dhirubhai Ambani Hospital", "Breach Candy Hospital",
  "Hinduja Hospital", "Lilavati Hospital", "Hiranandani Hospital",
  "Wockhardt Hospital", "Columbia Asia Hospital", "Aster CMI",
  "KIMS Hospital", "Yashoda Hospitals"
];

const cities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Pune"];
const facilities = ["24/7 Emergency", "ICU", "Pharmacy", "Parking", "Advanced Imaging", "Home Collection", "Online Reports", "OPD", "Blood Bank", "Ambulance", "Cafeteria", "WiFi"];
const imageUrls = [
  "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1538108149393-cebb609b5523?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=800&auto=format&fit=crop"
];

const serviceTemplates = [
  { name: "MRI Brain", category: "Imaging", basePrice: 8000 },
  { name: "MRI Spine", category: "Imaging", basePrice: 7500 },
  { name: "CT Scan Head", category: "Imaging", basePrice: 4000 },
  { name: "CT Scan Abdomen", category: "Imaging", basePrice: 5000 },
  { name: "Chest X-Ray", category: "Imaging", basePrice: 600 },
  { name: "Joint X-Ray", category: "Imaging", basePrice: 700 },
  { name: "Complete Blood Count (CBC)", category: "Pathology", basePrice: 400 },
  { name: "Lipid Profile", category: "Pathology", basePrice: 800 },
  { name: "Thyroid Profile", category: "Pathology", basePrice: 900 },
  { name: "Ultrasound Whole Abdomen", category: "Imaging", basePrice: 1500 },
  { name: "Ultrasound Pelvis", category: "Imaging", basePrice: 1200 },
  { name: "ECG", category: "Cardiology", basePrice: 300 },
  { name: "2D Echo", category: "Cardiology", basePrice: 2000 },
  { name: "Basic Health Checkup", category: "Packages", basePrice: 1500 },
  { name: "Comprehensive Health Checkup", category: "Packages", basePrice: 4500 },
  { name: "Diabetes Screening", category: "Pathology", basePrice: 500 },
  { name: "Liver Function Test (LFT)", category: "Pathology", basePrice: 750 },
  { name: "Kidney Function Test (KFT)", category: "Pathology", basePrice: 800 },
  { name: "Vitamin D Test", category: "Pathology", basePrice: 1200 },
  { name: "Vitamin B12 Test", category: "Pathology", basePrice: 1000 },
  { name: "Routine Urine Test", category: "Pathology", basePrice: 200 },
  { name: "Mammography", category: "Imaging", basePrice: 2500 },
  { name: "PET Scan Whole Body", category: "Imaging", basePrice: 18000 },
  { name: "Dental Consultation", category: "Consultation", basePrice: 500 },
  { name: "General Physician Consultation", category: "Consultation", basePrice: 600 },
  { name: "Cardiology Consultation", category: "Consultation", basePrice: 1000 },
  { name: "Dermatology Consultation", category: "Consultation", basePrice: 800 },
  { name: "Orthopedic Consultation", category: "Consultation", basePrice: 900 },
  { name: "ENT Consultation", category: "Consultation", basePrice: 700 },
  { name: "Neurology Consultation", category: "Consultation", basePrice: 1200 },
  { name: "Pediatric Consultation", category: "Consultation", basePrice: 600 },
  { name: "Gynecology Consultation", category: "Consultation", basePrice: 800 },
  { name: "Oncology Consultation", category: "Consultation", basePrice: 1500 }
];

function getRandomItems(arr, min, max) {
  const count = Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function randRange(min, max) {
  return Math.random() * (max - min) + min;
}

const hospitals = [];
const services = [];
let serviceIdCounter = 1;

const cityCoordinates = {
  "Mumbai": { lat: 19.0760, lng: 72.8777, state: "Maharashtra" },
  "Delhi": { lat: 28.7041, lng: 77.1025, state: "Delhi" },
  "Bangalore": { lat: 12.9716, lng: 77.5946, state: "Karnataka" },
  "Hyderabad": { lat: 17.3850, lng: 78.4867, state: "Telangana" },
  "Pune": { lat: 18.5204, lng: 73.8567, state: "Maharashtra" },
  "Surat": { lat: 21.1702, lng: 72.8311, state: "Gujarat" },
  "Ahmedabad": { lat: 23.0225, lng: 72.5714, state: "Gujarat" },
  "Jaipur": { lat: 26.9124, lng: 75.7873, state: "Rajasthan" },
  "Chennai": { lat: 13.0827, lng: 80.2707, state: "Tamil Nadu" },
  "Kolkata": { lat: 22.5726, lng: 88.3639, state: "West Bengal" }
};

const citiesList = Object.keys(cityCoordinates);

for (let i = 0; i < hospitalNames.length; i++) {
  const hId = `h${i + 1}`;
  const city = citiesList[i % citiesList.length]; // distribute evenly
  const cityData = cityCoordinates[city];
  const lat = cityData.lat + randRange(-0.15, 0.15); // within ~15km
  const lng = cityData.lng + randRange(-0.15, 0.15);
  const rating = parseFloat(randRange(3.5, 4.9).toFixed(1));
  const reviewCount = Math.floor(randRange(100, 3000));
  
  hospitals.push({
    id: hId,
    name: hospitalNames[i],
    address: `${Math.floor(Math.random() * 900) + 10} Healthcare Blvd, ${city}`,
    city: city,
    state: cityData.state,
    zipCode: "40000" + Math.floor(Math.random() * 9),
    coordinates: { lat: parseFloat(lat.toFixed(4)), lng: parseFloat(lng.toFixed(4)) },
    rating: rating,
    reviewCount: reviewCount,
    facilities: getRandomItems(facilities, 3, 7),
    priceScore: Math.floor(Math.random() * 5) + 1,
    overallScore: parseFloat(randRange(7.0, 9.8).toFixed(1)),
    imageUrl: imageUrls[i % imageUrls.length]
  });

  // Assign 10-20 random services to this hospital
  const assignedServices = getRandomItems(serviceTemplates, 10, 20);
  for (const template of assignedServices) {
    // vary price by ±20%
    const priceVariation = 1 + randRange(-0.2, 0.2);
    let price = Math.round(template.basePrice * priceVariation);
    
    // Nearest 10s
    price = Math.round(price / 10) * 10;
    
    const waitTime = Math.floor(randRange(5, 120));
    
    const today = new Date();
    const availableSlots = [];
    if (Math.random() > 0.3) {
      availableSlots.push(new Date(today.setHours(10, 0, 0, 0)).toISOString());
    }
    if (Math.random() > 0.5) {
      availableSlots.push(new Date(today.setHours(14, 30, 0, 0)).toISOString());
    }
    const tmrw = new Date();
    tmrw.setDate(tmrw.getDate() + 1);
    availableSlots.push(new Date(tmrw.setHours(9, 0, 0, 0)).toISOString());

    services.push({
      id: `s${serviceIdCounter++}`,
      hospitalId: hId,
      name: template.name,
      category: template.category,
      price: price,
      estimatedWaitTime: waitTime,
      availableSlots: availableSlots
    });
  }
}

const fileContent = `import { Hospital, HealthcareService } from "@/types";

export const MOCK_HOSPITALS: Hospital[] = ${JSON.stringify(hospitals, null, 2)};

export const MOCK_SERVICES: HealthcareService[] = ${JSON.stringify(services, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, 'src/services/mockData.ts'), fileContent);
console.log("Generated " + hospitals.length + " hospitals and " + services.length + " services.");
